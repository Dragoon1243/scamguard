import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, Between, ILike } from 'typeorm';
import { Report, RiskLevel } from './entities/report.entity';
import { CreateReportDto } from './dto/create-report.dto';
import { UpdateReportDto } from './dto/update-report.dto';
import { UsersService } from '../users/users.service';

@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(Report)
    private reportsRepository: Repository<Report>,
    private usersService: UsersService,
  ) {}

  async create(createReportDto: CreateReportDto, userId: string): Promise<Report> {
    const report = this.reportsRepository.create({
      ...createReportDto,
      reportedById: userId,
    });

    const savedReport = await this.reportsRepository.save(report);
    
    // Update user trust score
    await this.usersService.updateTrustScore(userId, 5);

    return this.findOne(savedReport.id);
  }

  async findAll(
    page = 1,
    limit = 10,
    filters: {
      scamType?: string;
      riskLevel?: string;
      search?: string;
      startDate?: Date;
      endDate?: Date;
    } = {},
  ): Promise<{ data: Report[]; total: number; page: number; limit: number; totalPages: number }> {
    const skip = (page - 1) * limit;
    const where: any = {};

    if (filters.scamType) {
      where.scamType = filters.scamType;
    }

    if (filters.riskLevel) {
      where.riskLevel = filters.riskLevel;
    }

    if (filters.search) {
      where.description = ILike(`%${filters.search}%`);
    }

    if (filters.startDate && filters.endDate) {
      where.incidentDate = Between(filters.startDate, filters.endDate);
    }

    const [data, total] = await this.reportsRepository.findAndCount({
      where,
      relations: ['reportedBy'],
      order: { createdAt: 'DESC' },
      skip,
      take: limit,
    });

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<Report> {
    const report = await this.reportsRepository.findOne({
      where: { id },
      relations: ['reportedBy', 'comments', 'comments.user'],
    });

    if (!report) {
      throw new NotFoundException('Report not found');
    }

    return report;
  }

  async update(
    id: string,
    updateReportDto: UpdateReportDto,
    userId: string,
    isAdmin = false,
  ): Promise<Report> {
    const report = await this.findOne(id);

    if (report.reportedById !== userId && !isAdmin) {
      throw new ForbiddenException('You are not authorized to update this report');
    }

    Object.assign(report, updateReportDto);
    return this.reportsRepository.save(report);
  }

  async remove(id: string, userId: string, isAdmin = false): Promise<void> {
    const report = await this.findOne(id);

    if (report.reportedById !== userId && !isAdmin) {
      throw new ForbiddenException('You are not authorized to delete this report');
    }

    await this.reportsRepository.remove(report);
  }

  async voteReport(id: string, userId: string, vote: 'up' | 'down'): Promise<Report> {
    const report = await this.findOne(id);

    if (vote === 'up') {
      report.upvotes += 1;
      await this.usersService.updateTrustScore(report.reportedById, 1);
    } else {
      report.downvotes += 1;
      await this.usersService.updateTrustScore(report.reportedById, -1);
    }

    return this.reportsRepository.save(report);
  }

  async verifyReport(id: string, userId: string): Promise<Report> {
    const report = await this.findOne(id);
    report.verifiedCount += 1;

    if (report.verifiedCount >= 3 && !report.isVerified) {
      report.isVerified = true;
      await this.usersService.updateTrustScore(report.reportedById, 10);
    }

    return this.reportsRepository.save(report);
  }

  async searchByPhoneNumber(phoneNumber: string): Promise<Report[]> {
    return this.reportsRepository.find({
      where: { phoneNumber: ILike(`%${phoneNumber}%`) },
      order: { createdAt: 'DESC' },
      relations: ['reportedBy'],
    });
  }

  async searchByUpiId(upiId: string): Promise<Report[]> {
    return this.reportsRepository.find({
      where: { upiId: ILike(`%${upiId}%`) },
      order: { createdAt: 'DESC' },
      relations: ['reportedBy'],
    });
  }

  async getCommunityStats() {
    const totalReports = await this.reportsRepository.count();
    const totalMoneySaved = await this.reportsRepository
      .createQueryBuilder('report')
      .select('SUM(report.amountInvolved)', 'total')
      .getRawOne();

    const recentActivity = await this.reportsRepository
      .createQueryBuilder('report')
      .select('DATE(report.createdAt)', 'date')
      .addSelect('COUNT(*)', 'count')
      .where('report.createdAt >= :date', {
        date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      })
      .groupBy('DATE(report.createdAt)')
      .orderBy('date', 'DESC')
      .getRawMany();

    return {
      totalReports,
      totalMoneySaved: totalMoneySaved.total || 0,
      recentActivity,
    };
  }
}
