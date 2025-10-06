import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Comment } from '../../comments/entities/comment.entity';

export enum ScamType {
  UPI_FRAUD = 'upi_fraud',
  CALL_SCAM = 'call_scam',
  SMS_PHISHING = 'sms_phishing',
  ONLINE_SCAM = 'online_scam',
  IMPERSONATION = 'impersonation',
  INVESTMENT_SCAM = 'investment_scam',
  LOTTERY_SCAM = 'lottery_scam',
  JOB_SCAM = 'job_scam',
  OTHER = 'other',
}

export enum RiskLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
}

@Entity('reports')
export class Report {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'enum', enum: ScamType })
  scamType: ScamType;

  @Column({ nullable: true })
  scammerName: string;

  @Column({ nullable: true })
  phoneNumber: string;

  @Column({ nullable: true })
  upiId: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'decimal', precision: 12, scale: 2, nullable: true })
  amountInvolved: number;

  @Column({ type: 'timestamp', nullable: true })
  incidentDate: Date;

  @Column({ type: 'jsonb', nullable: true })
  evidenceImages: string[];

  @Column({ type: 'enum', enum: RiskLevel, default: RiskLevel.MEDIUM })
  riskLevel: RiskLevel;

  @Column({ default: 0 })
  upvotes: number;

  @Column({ default: 0 })
  downvotes: number;

  @Column({ default: 0 })
  verifiedCount: number;

  @Column({ default: false })
  isVerified: boolean;

  @Column({ type: 'uuid' })
  reportedById: string;

  @ManyToOne(() => User, (user) => user.reports)
  @JoinColumn({ name: 'reportedById' })
  reportedBy: User;

  @OneToMany(() => Comment, (comment) => comment.report)
  comments: Comment[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
