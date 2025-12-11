import Papa from 'papaparse';
import { CSVRow, LevelData, ValidationError, EXPECTED_HEADERS, SUBTOTAL_ROWS } from './types';

/**
 * Validates that the CSV headers match exactly what we expect
 */
function validateHeaders(headers: string[]): ValidationError | null {
  if (headers.length !== EXPECTED_HEADERS.length) {
    return {
      type: 'header',
      message: `Expected ${EXPECTED_HEADERS.length} columns, but found ${headers.length}`,
    };
  }

  for (let i = 0; i < EXPECTED_HEADERS.length; i++) {
    if (headers[i] !== EXPECTED_HEADERS[i]) {
      return {
        type: 'header',
        message: `Column ${i + 1} should be "${EXPECTED_HEADERS[i]}" but found "${headers[i]}"`,
        column: headers[i],
      };
    }
  }

  return null;
}

/**
 * Validates a single numeric value
 */
function validateNumeric(value: string, fieldName: string, rowIndex: number): ValidationError | null {
  const trimmed = value.trim();

  if (trimmed === '') {
    return {
      type: 'data',
      message: `Missing value for "${fieldName}"`,
      row: rowIndex,
      column: fieldName,
    };
  }

  const num = Number(trimmed);
  if (isNaN(num)) {
    return {
      type: 'data',
      message: `Invalid number for "${fieldName}": "${trimmed}"`,
      row: rowIndex,
      column: fieldName,
    };
  }

  if (num < 0) {
    return {
      type: 'data',
      message: `Negative value not allowed for "${fieldName}": ${num}`,
      row: rowIndex,
      column: fieldName,
    };
  }

  return null;
}

/**
 * Parses and validates a CSV file
 */
export async function parseAndValidateCSV(file: File): Promise<{ data: LevelData[]; errors: ValidationError[] }> {
  return new Promise((resolve) => {
    const errors: ValidationError[] = [];

    Papa.parse<CSVRow>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        // Validate headers
        if (results.meta.fields) {
          const headerError = validateHeaders(results.meta.fields);
          if (headerError) {
            errors.push(headerError);
            return resolve({ data: [], errors });
          }
        }

        // Check for extra columns
        if (results.meta.fields && results.meta.fields.length > EXPECTED_HEADERS.length) {
          errors.push({
            type: 'extra_columns',
            message: 'CSV contains extra columns beyond the expected template',
          });
          return resolve({ data: [], errors });
        }

        const levelData: LevelData[] = [];

        // Validate and parse each row
        results.data.forEach((row, index) => {
          const level = row.Level?.trim();

          if (!level) {
            errors.push({
              type: 'data',
              message: 'Missing Level name',
              row: index + 2, // +2 because of header row and 0-indexing
            });
            return;
          }

          // Skip subtotal rows - they will be calculated
          if (SUBTOTAL_ROWS.includes(level as any)) {
            return;
          }

          // Validate all numeric fields
          const numericFields: [keyof CSVRow, string][] = [
            ['Served', 'Served'],
            ['# Employment', '# Employment'],
            ['# HSE', '# HSE'],
            ['#Post_Secondary', '#Post_Secondary'],
            ['#Level_Gain', '#Level_Gain'],
            ['Any_Outcome', 'Any_Outcome'],
          ];

          for (const [field, displayName] of numericFields) {
            const error = validateNumeric(row[field], displayName, index + 2);
            if (error) {
              errors.push(error);
            }
          }

          // If this row has errors, don't add it to data
          if (errors.length > 0) {
            return;
          }

          // Parse the row
          levelData.push({
            level,
            served: Number(row.Served),
            employment: Number(row['# Employment']),
            hse: Number(row['# HSE']),
            postSecondary: Number(row['#Post_Secondary']),
            levelGain: Number(row['#Level_Gain']),
            anyOutcome: Number(row.Any_Outcome),
            percentChange: 0, // Start at baseline
          });
        });

        resolve({ data: levelData, errors });
      },
      error: (error) => {
        errors.push({
          type: 'data',
          message: `CSV parsing error: ${error.message}`,
        });
        resolve({ data: [], errors });
      },
    });
  });
}

/**
 * Formats validation errors for display
 */
export function formatValidationErrors(errors: ValidationError[]): string {
  return errors.map((error) => {
    let msg = error.message;
    if (error.row) msg += ` (Row ${error.row})`;
    if (error.column) msg += ` (Column: ${error.column})`;
    return msg;
  }).join('\n');
}
