import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const existingUser = await this.usersRepository.findOne({
      where: { email: createUserDto.email },
    });

    if (existingUser) {
      throw new ConflictException('Email already in use');
    }

    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
    const user = this.usersRepository.create({
      ...createUserDto,
      password: hashedPassword,
    });

    return this.usersRepository.save(user);
  }

  async findByEmail(email: string, withPassword = false): Promise<User | undefined> {
    const selectFields: (keyof User)[] = [
      'id',
      'email',
      'fullName',
      'phoneNumber',
      'role',
      'isVerified',
      'trustScore',
      'createdAt',
      'updatedAt',
    ];

    if (withPassword) {
      selectFields.push('password');
    }

    return this.usersRepository.findOne({
      where: { email },
      select: selectFields,
    });
  }

  async findOne(id: string): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);
    Object.assign(user, updateUserDto);
    return this.usersRepository.save(user);
  }

  async remove(id: string): Promise<void> {
    const result = await this.usersRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('User not found');
    }
  }

  async updateTrustScore(id: string, score: number): Promise<User> {
    const user = await this.findOne(id);
    user.trustScore = Math.max(0, Math.min(100, user.trustScore + score));
    return this.usersRepository.save(user);
  }

  async getUserStats(id: string) {
    const user = await this.usersRepository.findOne({
      where: { id },
      relations: ['reports'],
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const reportsSubmitted = user.reports.length;
    const reportsVerified = user.reports.filter((r) => r.isVerified).length;

    return {
      reportsSubmitted,
      reportsVerified,
      trustScore: user.trustScore,
      communityImpact: reportsSubmitted * 10 + reportsVerified * 20,
      rank: await this.getUserRank(id),
    };
  }

  private async getUserRank(userId: string): Promise<number> {
    const users = await this.usersRepository.find({
      order: { trustScore: 'DESC' },
    });
    return users.findIndex((u) => u.id === userId) + 1;
  }
}
