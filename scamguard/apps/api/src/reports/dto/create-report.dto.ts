import { ApiProperty } from '@nestjs/swagger';
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsNumber,
  IsDateString,
  IsArray,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { ScamType, RiskLevel } from '../entities/report.entity';

export class CreateReportDto {
  @ApiProperty({ enum: ScamType, example: ScamType.UPI_FRAUD })
  @IsEnum(ScamType)
  @IsNotEmpty()
  scamType: ScamType;

  @ApiProperty({ example: 'John Scammer', required: false })
  @IsString()
  @IsOptional()
  scammerName?: string;

  @ApiProperty({ example: '+1234567890', required: false })
  @IsString()
  @IsOptional()
  phoneNumber?: string;

  @ApiProperty({ example: 'scammer@upi', required: false })
  @IsString()
  @IsOptional()
  upiId?: string;

  @ApiProperty({ example: 'Received a fraudulent call asking for OTP' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 5000, required: false })
  @Transform(({ value }) => value ? Number(value) : undefined)
  @IsNumber()
  @IsOptional()
  amountInvolved?: number;

  @ApiProperty({ example: '2024-01-15T10:30:00Z', required: false })
  @IsDateString()
  @IsOptional()
  incidentDate?: string;

  @ApiProperty({ enum: RiskLevel, example: RiskLevel.MEDIUM, required: false })
  @IsEnum(RiskLevel)
  @IsOptional()
  riskLevel?: RiskLevel;

  @ApiProperty({ type: 'array', items: { type: 'string', format: 'binary' }, required: false })
  @IsArray()
  @IsOptional()
  evidenceImages?: string[];
}
