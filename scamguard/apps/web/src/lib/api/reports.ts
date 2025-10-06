import api from './client';

export interface Report {
  id: string;
  scamType: string;
  scammerName?: string;
  phoneNumber?: string;
  upiId?: string;
  description: string;
  amountInvolved?: number;
  incidentDate?: string;
  evidenceImages?: string[];
  riskLevel: 'low' | 'medium' | 'high';
  upvotes: number;
  downvotes: number;
  verifiedCount: number;
  isVerified: boolean;
  reportedById: string;
  reportedBy: {
    id: string;
    fullName: string;
    trustScore: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ReportFilters {
  scamType?: string;
  riskLevel?: string;
  search?: string;
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
}

export const getReports = async (
  filters: ReportFilters = {}
): Promise<PaginatedResponse<Report>> => {
  const { page = 1, limit = 10, ...rest } = filters;
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
    ...Object.entries(rest).reduce((acc, [key, value]) => {
      if (value !== undefined && value !== '') {
        acc[key] = value.toString();
      }
      return acc;
    }, {} as Record<string, string>),
  });

  const response = await api.get<PaginatedResponse<Report>>(`/reports?${params}`);
  return response.data;
};

export const getReport = async (id: string): Promise<Report> => {
  const response = await api.get<Report>(`/reports/${id}`);
  return response.data;
};

export const createReport = async (data: any): Promise<Report> => {
  const isFormData = data instanceof FormData;
  const response = await api.post<Report>('/reports', data, {
    headers: isFormData ? {
      'Content-Type': 'multipart/form-data',
    } : undefined,
  });
  return response.data;
};

export const updateReport = async (id: string, data: Partial<Report>): Promise<Report> => {
  const response = await api.patch<Report>(`/reports/${id}`, data);
  return response.data;
};

export const deleteReport = async (id: string): Promise<void> => {
  await api.delete(`/reports/${id}`);
};

export const voteReport = async (id: string, vote: 'up' | 'down'): Promise<Report> => {
  const response = await api.post<Report>(`/reports/${id}/vote`, { vote });
  return response.data;
};

export const verifyReport = async (id: string): Promise<Report> => {
  const response = await api.post<Report>(`/reports/${id}/verify`);
  return response.data;
};

export const searchByPhoneNumber = async (phoneNumber: string): Promise<Report[]> => {
  const response = await api.get<Report[]>(`/reports/search/phone/${phoneNumber}`);
  return response.data;
};

export const searchByUpiId = async (upiId: string): Promise<Report[]> => {
  const response = await api.get<Report[]>(`/reports/search/upi/${upiId}`);
  return response.data;
};

export const getCommunityStats = async () => {
  const response = await api.get('/reports/stats');
  return response.data;
};

export const searchReports = async (query: string, type: 'phone' | 'upi' | 'name'): Promise<Report[]> => {
  if (type === 'phone') {
    return searchByPhoneNumber(query);
  } else if (type === 'upi') {
    return searchByUpiId(query);
  } else {
    const response = await api.get<Report[]>(`/reports/search/name/${query}`);
    return response.data;
  }
};
