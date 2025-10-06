'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { searchReports } from '@/lib/api/reports';
import { MagnifyingGlassIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export default function SearchPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState<'phone' | 'upi' | 'name'>('phone');
  const [hasSearched, setHasSearched] = useState(false);

  const { data: results, isLoading, refetch } = useQuery({
    queryKey: ['search', searchQuery, searchType],
    queryFn: () => searchReports(searchQuery, searchType),
    enabled: false,
  });

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setHasSearched(true);
      refetch();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-100 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-80 h-80 bg-amber-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-red-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center">
            <div className="p-2 bg-gradient-to-br from-amber-600 to-orange-600 rounded-xl mr-3">
              <ShieldCheckIcon className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">Search & Verify</h1>
          </div>
          <Link
            href="/dashboard"
            className="px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-amber-600 to-orange-600 rounded-full hover:from-amber-700 hover:to-orange-700 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
          >
            Back to Dashboard
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 relative z-10">
        {/* Search Form */}
        <div className="bg-white shadow rounded-lg p-6 mb-8">
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            Search for Phone Numbers, UPI IDs, or Names
          </h2>
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-1">
                <label htmlFor="searchQuery" className="block text-sm font-medium text-gray-700 mb-2">
                  Search Query
                </label>
                <input
                  id="searchQuery"
                  type="text"
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Enter phone number, UPI ID, or name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="w-48">
                <label htmlFor="searchType" className="block text-sm font-medium text-gray-700 mb-2">
                  Search Type
                </label>
                <select
                  id="searchType"
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  value={searchType}
                  onChange={(e) => setSearchType(e.target.value as 'phone' | 'upi' | 'name')}
                >
                  <option value="phone">Phone Number</option>
                  <option value="upi">UPI ID</option>
                  <option value="name">Name</option>
                </select>
              </div>
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
            >
              <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
              {isLoading ? 'Searching...' : 'Search'}
            </button>
          </form>
        </div>

        {/* Search Results */}
        {hasSearched && (
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Search Results</h2>
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
              </div>
            ) : results && results.length > 0 ? (
              <div className="space-y-4">
                {results.map((report: any) => (
                  <div
                    key={report.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              report.riskLevel === 'high'
                                ? 'bg-red-100 text-red-800'
                                : report.riskLevel === 'medium'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-green-100 text-green-800'
                            }`}
                          >
                            {report.riskLevel.toUpperCase()} RISK
                          </span>
                          <span className="text-sm font-medium text-gray-900">
                            {report.scamType.replace(/_/g, ' ').toUpperCase()}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600 mb-2">
                          {report.phoneNumber && (
                            <p>
                              <span className="font-medium">Phone:</span> {report.phoneNumber}
                            </p>
                          )}
                          {report.upiId && (
                            <p>
                              <span className="font-medium">UPI ID:</span> {report.upiId}
                            </p>
                          )}
                          {report.scammerName && (
                            <p>
                              <span className="font-medium">Name:</span> {report.scammerName}
                            </p>
                          )}
                        </div>
                        <p className="text-sm text-gray-700">{report.description}</p>
                        {report.amountLost > 0 && (
                          <p className="text-sm text-red-600 mt-2">
                            <span className="font-medium">Amount Lost:</span> ₹{report.amountLost}
                          </p>
                        )}
                      </div>
                      <div className="text-sm text-gray-500">
                        {new Date(report.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <ShieldCheckIcon className="mx-auto h-12 w-12 text-green-500" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No Reports Found</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Great news! This {searchType} hasn't been reported for scams.
                </p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
