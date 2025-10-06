import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, IsNumber, IsDateString } from 'class-validator';
import { ScamType, RiskLevel } from '../entities/report.entity';

export class UpdateReportDto {
  @ApiProperty({ enum: ScamType, required: false })
  @IsEnum(ScamType)
  @IsOptional()
  scamType?: ScamType;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  scammerName?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  phoneNumber?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  upiId?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  amountInvolved?: number;

  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  incidentDate?: string;

  @ApiProperty({ enum: RiskLevel, required: false })
  @IsEnum(RiskLevel)
  @IsOptional()
  riskLevel?: RiskLevel;
}
