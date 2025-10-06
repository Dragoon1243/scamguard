// User Types
export enum UserRole {
  USER = 'user',
  MODERATOR = 'moderator',
  ADMIN = 'admin',
}

export interface User {
  id: string;
  email: string;
  phoneNumber?: string;
  fullName: string;
  role: UserRole;
  isVerified: boolean;
  trustScore: number;
  createdAt: string;
  updatedAt: string;
}

// Report Types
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

export interface Report {
  id: string;
  scamType: ScamType;
  scammerName?: string;
  phoneNumber?: string;
  upiId?: string;
  description: string;
  amountInvolved?: number;
  incidentDate?: string;
  evidenceImages?: string[];
  riskLevel: RiskLevel;
  upvotes: number;
  downvotes: number;
  verifiedCount: number;
  isVerified: boolean;
  reportedById: string;
  reportedBy: Pick<User, 'id' | 'fullName' | 'trustScore'>;
  createdAt: string;
  updatedAt: string;
}

// Comment Types
export interface Comment {
  id: string;
  content: string;
  reportId: string;
  userId: string;
  user: Pick<User, 'id' | 'fullName' | 'trustScore'>;
  createdAt: string;
  updatedAt: string;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Authentication Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  fullName: string;
  phoneNumber?: string;
}

export interface AuthResponse {
  access_token: string;
  user: User;
}

// Report Filter Types
export interface ReportFilters {
  scamType?: ScamType;
  riskLevel?: RiskLevel;
  search?: string;
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
}

// Statistics Types
export interface CommunityStats {
  totalUsers: number;
  totalReports: number;
  totalMoneySaved: number;
  activeRegions: string[];
  recentActivity: {
    date: string;
    count: number;
  }[];
}

export interface UserStats {
  reportsSubmitted: number;
  reportsVerified: number;
  communityImpact: number;
  trustScore: number;
  rank: number;
}

// Notification Types
export enum NotificationType {
  NEW_REPORT = 'new_report',
  REPORT_VERIFIED = 'report_verified',
  COMMENT_ADDED = 'comment_added',
  HIGH_RISK_ALERT = 'high_risk_alert',
  TRUST_SCORE_UPDATED = 'trust_score_updated',
}

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  userId: string;
  isRead: boolean;
  metadata?: Record<string, any>;
  createdAt: string;
}

// Search Types
export interface SearchResult {
  phoneNumber?: string;
  upiId?: string;
  name?: string;
  riskLevel: RiskLevel;
  reportCount: number;
  lastReportedAt?: string;
  reports: Report[];
}

// Form Types
export interface CreateReportDto {
  scamType: ScamType;
  scammerName?: string;
  phoneNumber?: string;
  upiId?: string;
  description: string;
  amountInvolved?: number;
  incidentDate?: string;
  evidenceImages?: File[];
}

export interface UpdateReportDto {
  scamType?: ScamType;
  scammerName?: string;
  phoneNumber?: string;
  upiId?: string;
  description?: string;
  amountInvolved?: number;
  incidentDate?: string;
  riskLevel?: RiskLevel;
}

export interface UpdateUserDto {
  fullName?: string;
  phoneNumber?: string;
  email?: string;
}

// Vote Types
export enum VoteType {
  UP = 'up',
  DOWN = 'down',
}

export interface VoteDto {
  vote: VoteType;
}
