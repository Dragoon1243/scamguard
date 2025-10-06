'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { getReports } from '@/lib/api/reports';
import { ShieldCheckIcon, PlusIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export default function ReportsPage() {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const limit = 10;

  const { data: reportsData, isLoading } = useQuery({
    queryKey: ['reports', page],
    queryFn: () => getReports({ page, limit }),
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-fuchsia-50 to-pink-100 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-80 h-80 bg-violet-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-fuchsia-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center">
            <div className="p-2 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-xl mr-3">
              <ShieldCheckIcon className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">All Reports</h1>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/reports/new"
              className="inline-flex items-center px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-full hover:from-violet-700 hover:to-fuchsia-700 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              <PlusIcon className="h-5 w-5 mr-2" />
              Report a Scam
            </Link>
            <Link
              href="/dashboard"
              className="px-5 py-2 text-sm font-medium text-gray-700 bg-white/80 backdrop-blur border border-gray-300 rounded-full hover:bg-white transition-all"
            >
              Back to Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 relative z-10">
        {/* Reports List */}
        <div className="bg-white shadow rounded-lg overflow-hidden">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
            </div>
          ) : reportsData?.data.length === 0 ? (
            <div className="text-center py-12">
              <ShieldCheckIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No reports yet</h3>
              <p className="mt-1 text-sm text-gray-500">
                Be the first to report a scam and help protect the community.
              </p>
              <div className="mt-6">
                <Link
                  href="/reports/new"
                  className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
                >
                  <PlusIcon className="h-5 w-5 mr-2" />
                  Report a Scam
                </Link>
              </div>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-gray-200">
                {reportsData?.data.map((report: any) => (
                  <li key={report.id} className="px-6 py-4 hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div
                          className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center ${
                            report.riskLevel === 'high'
                              ? 'bg-red-100'
                              : report.riskLevel === 'medium'
                              ? 'bg-yellow-100'
                              : 'bg-green-100'
                          }`}
                        >
                          <svg
                            className={`h-6 w-6 ${
                              report.riskLevel === 'high'
                                ? 'text-red-600'
                                : report.riskLevel === 'medium'
                                ? 'text-yellow-600'
                                : 'text-green-600'
                            }`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                            />
                          </svg>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span
                              className={`px-2 py-1 rounded text-xs font-medium ${
                                report.riskLevel === 'high'
                                  ? 'bg-red-100 text-red-800'
                                  : report.riskLevel === 'medium'
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : 'bg-green-100 text-green-800'
                              }`}
                            >
                              {report.riskLevel.toUpperCase()}
                            </span>
                            <span className="text-sm font-medium text-gray-900">
                              {report.scamType.replace(/_/g, ' ').toUpperCase()}
                            </span>
                          </div>
                          <div className="text-sm text-gray-600 mb-2">
                            {report.phoneNumber && (
                              <span className="mr-4">
                                <span className="font-medium">Phone:</span> {report.phoneNumber}
                              </span>
                            )}
                            {report.upiId && (
                              <span className="mr-4">
                                <span className="font-medium">UPI:</span> {report.upiId}
                              </span>
                            )}
                            {report.scammerName && (
                              <span>
                                <span className="font-medium">Name:</span> {report.scammerName}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-700 line-clamp-2">{report.description}</p>
                          {report.amountLost > 0 && (
                            <p className="text-sm text-red-600 mt-1">
                              <span className="font-medium">Amount Lost:</span> ₹{report.amountLost.toLocaleString()}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-col items-end ml-4">
                        <span className="text-sm text-gray-500">
                          {new Date(report.createdAt).toLocaleDateString()}
                        </span>
                        <span className="text-xs text-gray-400 mt-1">
                          {new Date(report.createdAt).toLocaleTimeString()}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Pagination */}
              {reportsData && reportsData.total > limit && (
                <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
                  <div className="flex-1 flex justify-between sm:hidden">
                    <button
                      onClick={() => setPage(Math.max(1, page - 1))}
                      disabled={page === 1}
                      className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
                    >
                      Previous
                    </button>
                    <button
                      onClick={() => setPage(page + 1)}
                      disabled={page * limit >= reportsData.total}
                      className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
                    >
                      Next
                    </button>
                  </div>
                  <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm text-gray-700">
                        Showing <span className="font-medium">{(page - 1) * limit + 1}</span> to{' '}
                        <span className="font-medium">
                          {Math.min(page * limit, reportsData.total)}
                        </span>{' '}
                        of <span className="font-medium">{reportsData.total}</span> results
                      </p>
                    </div>
                    <div>
                      <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                        <button
                          onClick={() => setPage(Math.max(1, page - 1))}
                          disabled={page === 1}
                          className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                        >
                          Previous
                        </button>
                        <button
                          onClick={() => setPage(page + 1)}
                          disabled={page * limit >= reportsData.total}
                          className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                        >
                          Next
                        </button>
                      </nav>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}
