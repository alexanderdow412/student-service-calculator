# Student Program Outcome Calculator

A modern, secure, spreadsheet-style web app for planning and projecting student program outcomes from CSV data.

## Features

- **Spreadsheet-style interface** with editable baseline data
- **Percentage-based sliders** to adjust enrollment projections (-100% to +200%)
- **Real-time calculations** of projected outcomes based on baseline rates
- **Summary cards** showing key metrics and changes
- **Automatic percentage calculations** in footer row
- **Client-side only** - no data sent to servers, ensuring privacy
- **CSV import/export** with strict validation
- **Responsive design** with Inter font and Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Using the Application

1. **Download the template**: Click "Download Template" to get a blank CSV file
2. **Fill in your data**: Add your baseline data for each level (ABE-1 through ABE-6, ESL-1 through ESL-6)
3. **Upload the CSV**: Click "Upload CSV" to import your data
4. **Adjust projections**: Use the percentage sliders to model scenarios (+10% = 10% increase in served students)
5. **View results**: See projected outcomes update in real-time

### Sample Data

A sample CSV file with realistic data is available at `/sample-data.csv` for testing.

## CSV Format

Your CSV must have exactly these columns in this order:

```
Level,Served,# Employment,# HSE,#Post_Secondary,#Level_Gain,Any_Outcome
```

- All numeric fields must contain valid non-negative numbers
- `Any_Outcome` must be provided (number of students with at least one outcome)
- Rows can include individual levels (ABE-1 through ABE-6, ESL-1 through ESL-6)
- Subtotal rows (Total ABE, Total ESL, OVERALL) are optional and will be auto-calculated

## How Projections Work

When you adjust a slider to +10%:
1. Baseline Served = 100 → Projected Served = 110
2. Each outcome scales proportionally:
   - If Employment baseline = 40 (40% rate) → Projected = 44
   - If Level Gain baseline = 50 (50% rate) → Projected = 55

## Security & Privacy

- **All processing is client-side** - no data leaves your browser
- **No storage** - data is cleared when you close/refresh the page
- **Security headers** configured for production deployment
- **No third-party scripts** or analytics tracking
- **HTTPS enforced** when deployed to Vercel

## Deployment

### Vercel (Recommended)

1. Push this repository to GitHub
2. Import to Vercel: [https://vercel.com/new](https://vercel.com/new)
3. Deploy with default settings (Next.js detected automatically)

Security headers are pre-configured in `next.config.ts`.

## Technology Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Font**: Inter (self-hosted via next/font)
- **CSV Parsing**: Papa Parse
- **Deployment**: Vercel

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with Inter font
│   └── page.tsx             # Main application page
├── components/
│   ├── Alert.tsx            # Error/success messages
│   ├── CsvUpload.tsx        # CSV file upload component
│   ├── SliderCell.tsx       # Percentage slider for projections
│   ├── SpreadsheetTable.tsx # Main data table
│   └── SummaryCards.tsx     # Summary metrics cards
├── lib/
│   ├── calculations.ts      # Projection and percentage logic
│   ├── csv.ts               # CSV parsing and validation
│   └── types.ts             # TypeScript interfaces
├── public/
│   ├── template.csv         # Blank template for download
│   └── sample-data.csv      # Sample data for testing
└── next.config.ts           # Security headers configuration
```

## License

This project was built following specifications from the Student Service Calculator README.
