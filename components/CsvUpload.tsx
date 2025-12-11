'use client';

import { useRef } from 'react';

interface CsvUploadProps {
  onFileSelect: (file: File) => void;
  isLoading?: boolean;
}

export default function CsvUpload({ onFileSelect, isLoading = false }: CsvUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
      // Reset input so same file can be selected again
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-3">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-sm font-semibold text-gray-900">Import Data</h2>
          <p className="text-xs text-gray-600 mt-0.5">
            Upload a CSV file matching the template format
          </p>
        </div>
        <label
          htmlFor="csv-upload"
          className={`px-3 py-1.5 text-xs font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 cursor-pointer ${
            isLoading ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {isLoading ? 'Processing...' : 'Upload CSV'}
          <input
            ref={fileInputRef}
            id="csv-upload"
            type="file"
            accept=".csv"
            onChange={handleFileChange}
            disabled={isLoading}
            className="sr-only"
          />
        </label>
      </div>
    </div>
  );
}
