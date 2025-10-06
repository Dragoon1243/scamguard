'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { createReport } from '@/lib/api/reports';
import { ShieldCheckIcon, PhotoIcon, XMarkIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import toast from 'react-hot-toast';

interface ReportFormData {
  scamType: string;
  phoneNumber?: string;
  upiId?: string;
  scammerName?: string;
  description: string;
  amountInvolved: number;
  riskLevel: 'low' | 'medium' | 'high';
  incidentDate: string;
}

export default function NewReportPage() {
  const router = useRouter();
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ReportFormData>();

  const createReportMutation = useMutation({
    mutationFn: createReport,
    onSuccess: () => {
      toast.success('Report submitted successfully!');
      router.push('/reports');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to submit report. Please try again.');
    },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    if (files.length + selectedImages.length > 5) {
      toast.error('You can upload maximum 5 images');
      return;
    }

    // Validate file size (max 5MB per image)
    const validFiles = files.filter(file => {
      if (file.size > 5 * 1024 * 1024) {
        toast.error(`${file.name} is too large. Max size is 5MB`);
        return false;
      }
      return true;
    });

    setSelectedImages(prev => [...prev, ...validFiles]);

    // Create previews
    validFiles.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviews(prev => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setSelectedImages(prev => prev.filter((_, i) => i !== index));
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  const onSubmit = (data: ReportFormData) => {
    // Validate images are uploaded
    if (selectedImages.length === 0) {
      toast.error('Please upload at least one evidence image');
      return;
    }

    const formData = new FormData();
    
    // Append form fields with proper handling
    formData.append('scamType', data.scamType);
    formData.append('description', data.description);
    formData.append('riskLevel', data.riskLevel);
    formData.append('incidentDate', data.incidentDate);
    
    // Optional fields - only append if they have values
    if (data.phoneNumber && data.phoneNumber.trim()) {
      formData.append('phoneNumber', data.phoneNumber.trim());
    }
    if (data.upiId && data.upiId.trim()) {
      formData.append('upiId', data.upiId.trim());
    }
    if (data.scammerName && data.scammerName.trim()) {
      formData.append('scammerName', data.scammerName.trim());
    }
    if (data.amountInvolved && data.amountInvolved > 0) {
      formData.append('amountInvolved', data.amountInvolved.toString());
    }

    // Append images
    selectedImages.forEach((image) => {
      formData.append('evidenceImages', image);
    });

    createReportMutation.mutate(formData as any);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-red-50 to-orange-100 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-80 h-80 bg-rose-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-red-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center">
            <div className="p-2 bg-gradient-to-br from-rose-600 to-red-600 rounded-xl mr-3">
              <ShieldCheckIcon className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-rose-600 to-red-600 bg-clip-text text-transparent">Report a Scam</h1>
          </div>
          <Link
            href="/dashboard"
            className="px-5 py-2 text-sm font-medium text-gray-700 bg-white/80 backdrop-blur border border-gray-300 rounded-full hover:bg-white transition-all"
          >
            Back to Dashboard
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white/90 backdrop-blur-lg shadow-2xl rounded-3xl p-8 border border-white/20">
          <div className="mb-6">
            <h2 className="text-lg font-medium text-gray-900">Report Details</h2>
            <p className="mt-1 text-sm text-gray-500">
              Help protect others by sharing information about a scam you've encountered.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Scam Type */}
            <div>
              <label htmlFor="scamType" className="block text-sm font-medium text-gray-700">
                Scam Type *
              </label>
              <select
                id="scamType"
                className={`mt-1 block w-full px-3 py-2 border ${
                  errors.scamType ? 'border-red-300' : 'border-gray-300'
                } rounded-md shadow-sm text-gray-900 focus:outline-none focus:ring-primary-500 focus:border-primary-500`}
                {...register('scamType', { required: 'Scam type is required' })}
              >
                <option value="">Select a scam type</option>
                <option value="upi_fraud">UPI Fraud</option>
                <option value="call_scam">Call/Phone Scam</option>
                <option value="sms_phishing">SMS Phishing</option>
                <option value="online_scam">Online Scam</option>
                <option value="impersonation">Impersonation</option>
                <option value="investment_scam">Investment Scam</option>
                <option value="lottery_scam">Lottery Scam</option>
                <option value="job_scam">Job Scam</option>
                <option value="other">Other</option>
              </select>
              {errors.scamType && (
                <p className="mt-2 text-sm text-red-600">{errors.scamType.message}</p>
              )}
            </div>

            {/* Contact Information */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700">
                  Phone Number
                </label>
                <input
                  id="phoneNumber"
                  type="tel"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  placeholder="+91 1234567890"
                  {...register('phoneNumber')}
                />
              </div>

              <div>
                <label htmlFor="upiId" className="block text-sm font-medium text-gray-700">
                  UPI ID
                </label>
                <input
                  id="upiId"
                  type="text"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  placeholder="scammer@upi"
                  {...register('upiId')}
                />
              </div>
            </div>

            {/* Scammer Name */}
            <div>
              <label htmlFor="scammerName" className="block text-sm font-medium text-gray-700">
                Scammer Name (if known)
              </label>
              <input
                id="scammerName"
                type="text"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                placeholder="Enter scammer's name"
                {...register('scammerName')}
              />
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                Description *
              </label>
              <textarea
                id="description"
                rows={4}
                className={`mt-1 block w-full px-3 py-2 border ${
                  errors.description ? 'border-red-300' : 'border-gray-300'
                } rounded-md shadow-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500`}
                placeholder="Describe what happened in detail..."
                {...register('description', { required: 'Description is required' })}
              />
              {errors.description && (
                <p className="mt-2 text-sm text-red-600">{errors.description.message}</p>
              )}
            </div>

            {/* Amount Lost and Risk Level */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="amountInvolved" className="block text-sm font-medium text-gray-700">
                  Amount Lost (₹)
                </label>
                <input
                  id="amountInvolved"
                  type="number"
                  min="0"
                  step="0.01"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  placeholder="0"
                  {...register('amountInvolved', { valueAsNumber: true })}
                />
              </div>

              <div>
                <label htmlFor="riskLevel" className="block text-sm font-medium text-gray-700">
                  Risk Level *
                </label>
                <select
                  id="riskLevel"
                  className={`mt-1 block w-full px-3 py-2 border ${
                    errors.riskLevel ? 'border-red-300' : 'border-gray-300'
                  } rounded-md shadow-sm text-gray-900 focus:outline-none focus:ring-primary-500 focus:border-primary-500`}
                  {...register('riskLevel', { required: 'Risk level is required' })}
                >
                  <option value="">Select risk level</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
                {errors.riskLevel && (
                  <p className="mt-2 text-sm text-red-600">{errors.riskLevel.message}</p>
                )}
              </div>
            </div>

            {/* Incident Date */}
            <div>
              <label htmlFor="incidentDate" className="block text-sm font-medium text-gray-700">
                Incident Date *
              </label>
              <input
                id="incidentDate"
                type="date"
                className={`mt-1 block w-full px-3 py-2 border ${
                  errors.incidentDate ? 'border-red-300' : 'border-gray-300'
                } rounded-md shadow-sm text-gray-900 focus:outline-none focus:ring-primary-500 focus:border-primary-500`}
                {...register('incidentDate', { required: 'Incident date is required' })}
              />
              {errors.incidentDate && (
                <p className="mt-2 text-sm text-red-600">{errors.incidentDate.message}</p>
              )}
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload Evidence * <span className="text-red-600">(Required - At least 1 image)</span>
              </label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md hover:border-primary-400 transition-colors">
                <div className="space-y-1 text-center">
                  <PhotoIcon className="mx-auto h-12 w-12 text-gray-400" />
                  <div className="flex text-sm text-gray-600">
                    <label
                      htmlFor="file-upload"
                      className="relative cursor-pointer bg-white rounded-md font-medium text-primary-600 hover:text-primary-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary-500"
                    >
                      <span>Upload images</span>
                      <input
                        id="file-upload"
                        name="file-upload"
                        type="file"
                        className="sr-only"
                        multiple
                        accept="image/*"
                        onChange={handleImageChange}
                      />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-500">PNG, JPG, GIF up to 5MB (Max 5 images)</p>
                </div>
              </div>

              {/* Image Previews */}
              {imagePreviews.length > 0 && (
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
                  {imagePreviews.map((preview, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={preview}
                        alt={`Preview ${index + 1}`}
                        className="h-24 w-full object-cover rounded-lg border border-gray-300"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <XMarkIcon className="h-4 w-4" />
                      </button>
                      <p className="text-xs text-gray-500 mt-1 truncate">
                        {selectedImages[index]?.name}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="flex justify-end gap-4">
              <Link
                href="/dashboard"
                className="px-6 py-3 border border-gray-300 rounded-xl shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-all"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={createReportMutation.isPending}
                className="px-8 py-3 border border-transparent rounded-xl shadow-lg text-base font-medium text-white bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 disabled:opacity-50 transition-all transform hover:scale-105"
              >
                {createReportMutation.isPending ? 'Submitting...' : 'Submit Report'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
