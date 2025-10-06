import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
  Query,
  UseInterceptors,
  UploadedFiles,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiTags, ApiConsumes } from '@nestjs/swagger';
import { ReportsService } from './reports.service';
import { CreateReportDto } from './dto/create-report.dto';
import { UpdateReportDto } from './dto/update-report.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { diskStorage } from 'multer';
import { extname } from 'path';

@ApiTags('reports')
@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @UseInterceptors(
    FilesInterceptor('evidenceImages', 5, {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const randomName = Array(32)
            .fill(null)
            .map(() => Math.round(Math.random() * 16).toString(16))
            .join('');
          cb(null, `${randomName}${extname(file.originalname)}`);
        },
      }),
      limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    }),
  )
  @ApiConsumes('multipart/form-data')
  create(
    @Request() req,
    @Body() createReportDto: CreateReportDto,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    // Convert string numbers to actual numbers for FormData
    if (createReportDto.amountInvolved) {
      createReportDto.amountInvolved = Number(createReportDto.amountInvolved);
    }
    
    if (files && files.length > 0) {
      createReportDto.evidenceImages = files.map((file) => file.filename);
    }
    return this.reportsService.create(createReportDto, req.user.id);
  }

  @Get()
  findAll(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('scamType') scamType?: string,
    @Query('riskLevel') riskLevel?: string,
    @Query('search') search?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    return this.reportsService.findAll(page || 1, limit || 10, {
      scamType,
      riskLevel,
      search,
      startDate: startDate ? new Date(startDate) : undefined,
      endDate: endDate ? new Date(endDate) : undefined,
    });
  }

  @Get('stats')
  getStats() {
    return this.reportsService.getCommunityStats();
  }

  @Get('search/phone/:phoneNumber')
  searchByPhone(@Param('phoneNumber') phoneNumber: string) {
    return this.reportsService.searchByPhoneNumber(phoneNumber);
  }

  @Get('search/upi/:upiId')
  searchByUpi(@Param('upiId') upiId: string) {
    return this.reportsService.searchByUpiId(upiId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.reportsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  update(
    @Param('id') id: string,
    @Body() updateReportDto: UpdateReportDto,
    @Request() req,
  ) {
    return this.reportsService.update(id, updateReportDto, req.user.id);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  remove(@Param('id') id: string, @Request() req) {
    return this.reportsService.remove(id, req.user.id);
  }

  @Post(':id/vote')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  vote(
    @Param('id') id: string,
    @Body() voteDto: { vote: 'up' | 'down' },
    @Request() req,
  ) {
    return this.reportsService.voteReport(id, req.user.id, voteDto.vote);
  }

  @Post(':id/verify')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  verify(@Param('id') id: string, @Request() req) {
    return this.reportsService.verifyReport(id, req.user.id);
  }
}
