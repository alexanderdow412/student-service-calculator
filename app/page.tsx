'use client';

import { useState } from 'react';
import { LevelData } from '@/lib/types';
import { parseAndValidateCSV, formatValidationErrors } from '@/lib/csv';
import { calculateOverallTotals } from '@/lib/calculations';
import CsvUpload from '@/components/CsvUpload';
import Alert from '@/components/Alert';
import SpreadsheetTable from '@/components/SpreadsheetTable';
import SummaryCards from '@/components/SummaryCards';

export default function Home() {
  const [levels, setLevels] = useState<LevelData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleFileSelect = async (file: File) => {
    setIsLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const { data, errors } = await parseAndValidateCSV(file);

      if (errors.length > 0) {
        setError(formatValidationErrors(errors));
        setLevels([]);
      } else if (data.length === 0) {
        setError('No valid data rows found in CSV');
        setLevels([]);
      } else {
        setLevels(data);
        setSuccess(true);
        // Auto-hide success message after 3 seconds
        setTimeout(() => setSuccess(false), 3000);
      }
    } catch (err) {
      setError(`Failed to process CSV: ${err instanceof Error ? err.message : 'Unknown error'}`);
      setLevels([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLevelUpdate = (index: number, updated: LevelData) => {
    const newLevels = [...levels];
    newLevels[index] = updated;
    setLevels(newLevels);
  };

  const handleResetAll = () => {
    const resetLevels = levels.map(level => ({
      ...level,
      percentChange: 0,
    }));
    setLevels(resetLevels);
  };

  const handleMasterChange = (percentChange: number) => {
    const updatedLevels = levels.map(level => ({
      ...level,
      percentChange,
    }));
    setLevels(updatedLevels);
  };

  const handleStartManualEntry = () => {
    // Initialize with empty data for all levels
    const emptyLevels: LevelData[] = [
      'ABE-1', 'ABE-2', 'ABE-3', 'ABE-4', 'ABE-5', 'ABE-6',
      'ESL-1', 'ESL-2', 'ESL-3', 'ESL-4', 'ESL-5', 'ESL-6'
    ].map(level => ({
      level,
      served: 0,
      employment: 0,
      hse: 0,
      postSecondary: 0,
      levelGain: 0,
      anyOutcome: 0,
      percentChange: 0,
    }));
    setLevels(emptyLevels);
  };

  const totals = levels.length > 0 ? calculateOverallTotals(levels) : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[1600px] mx-auto px-4 py-4 space-y-3">
        {/* Header */}
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-bold text-gray-900">
            Student Program Outcome Calculator
          </h1>
          <p className="text-sm text-gray-600 max-w-2xl mx-auto">
            Plan how expanding or contracting programming affects student outcomes.
            All data is processed locally in your browser and never sent to a server.
          </p>
        </div>

        {/* Alerts */}
        {error && (
          <Alert
            type="error"
            title="CSV Validation Failed"
            message={error}
            onClose={() => setError(null)}
          />
        )}

        {success && (
          <Alert
            type="success"
            title="CSV Loaded Successfully"
            message={`Loaded ${levels.length} level(s) from CSV`}
            onClose={() => setSuccess(false)}
          />
        )}

        {/* Main Content */}
        {levels.length > 0 && totals && (
          <>
            {/* Summary Cards */}
            <SummaryCards totals={totals} />

            {/* CSV Upload - Only show when data is loaded */}
            <CsvUpload onFileSelect={handleFileSelect} isLoading={isLoading} />

            {/* Spreadsheet Table */}
            <SpreadsheetTable
              levels={levels}
              onLevelUpdate={handleLevelUpdate}
              onResetAll={handleResetAll}
              onMasterChange={handleMasterChange}
            />
          </>
        )}

        {/* Empty State */}
        {levels.length === 0 && !error && !isLoading && (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <h3 className="mt-4 text-lg font-medium text-gray-900">No data loaded</h3>
            <p className="mt-2 text-sm text-gray-500 mb-6">
              Manually enter your baseline data or upload a CSV file to get started.
            </p>
            <div className="flex flex-col items-center gap-3">
              <button
                onClick={handleStartManualEntry}
                className="px-6 py-3 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Enter Data Manually
              </button>
              <div className="text-sm text-gray-500">or</div>
              <label
                htmlFor="csv-upload-empty"
                className="px-6 py-3 text-sm font-medium text-gray-700 bg-white border-2 border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 cursor-pointer"
              >
                Upload CSV File
                <input
                  id="csv-upload-empty"
                  type="file"
                  accept=".csv"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      handleFileSelect(file);
                      e.target.value = '';
                    }
                  }}
                  className="sr-only"
                />
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
