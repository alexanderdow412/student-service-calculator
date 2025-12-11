'use client';

import { useState } from 'react';
import { LevelData } from '@/lib/types';
import { calculateProjectedLevel, calculateABETotal, calculateESLTotal, calculateOverallTotals, formatPercentage } from '@/lib/calculations';
import SliderCell from './SliderCell';

interface SpreadsheetTableProps {
  levels: LevelData[];
  onLevelUpdate: (index: number, updated: LevelData) => void;
  onResetAll: () => void;
  onMasterChange: (percentChange: number) => void;
}

export default function SpreadsheetTable({ levels, onLevelUpdate, onResetAll, onMasterChange }: SpreadsheetTableProps) {
  const [masterPercent, setMasterPercent] = useState(0);
  const [showPublishTable, setShowPublishTable] = useState(false);
  const [showAdvocacyDialog, setShowAdvocacyDialog] = useState(false);
  const [region, setRegion] = useState('');
  const [cutType, setCutType] = useState('');
  const [generatedPrompt, setGeneratedPrompt] = useState('');

  const abeTotal = calculateABETotal(levels);
  const eslTotal = calculateESLTotal(levels);
  const overall = calculateOverallTotals(levels);

  const handleMasterPercentChange = (newMasterPercent: number) => {
    setMasterPercent(newMasterPercent);
    onMasterChange(newMasterPercent);
  };

  const handleCellEdit = (levelIndex: number, field: keyof LevelData, value: string) => {
    const numValue = Number(value);
    if (!isNaN(numValue) && numValue >= 0) {
      onLevelUpdate(levelIndex, {
        ...levels[levelIndex],
        [field]: numValue,
      });
    }
  };

  const handlePercentChange = (levelIndex: number, percentChange: number) => {
    onLevelUpdate(levelIndex, {
      ...levels[levelIndex],
      percentChange,
    });
  };

  const renderDataRow = (level: LevelData, index: number, isEditable: boolean = true) => {
    const projected = calculateProjectedLevel(level);

    return (
      <tr key={level.level} className="hover:bg-gray-50">
        {/* Level Name */}
        <td className="px-2 py-0.5 text-xs font-medium text-gray-900 whitespace-nowrap sticky left-0 bg-white border-r border-gray-200">
          {level.level}
        </td>

        {/* Baseline Data - Editable */}
        <td className="px-2 py-0.5 text-xs text-gray-900">
          {isEditable ? (
            <input
              type="number"
              value={level.served}
              onChange={(e) => handleCellEdit(index, 'served', e.target.value)}
              className="w-full px-1 py-0 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
              min="0"
            />
          ) : (
            level.served.toLocaleString()
          )}
        </td>
        <td className="px-2 py-0.5 text-xs text-gray-900">
          {isEditable ? (
            <input
              type="number"
              value={level.employment}
              onChange={(e) => handleCellEdit(index, 'employment', e.target.value)}
              className="w-full px-1 py-0 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
              min="0"
            />
          ) : (
            level.employment.toLocaleString()
          )}
        </td>
        <td className="px-2 py-0.5 text-xs text-gray-900">
          {isEditable ? (
            <input
              type="number"
              value={level.hse}
              onChange={(e) => handleCellEdit(index, 'hse', e.target.value)}
              className="w-full px-1 py-0 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
              min="0"
            />
          ) : (
            level.hse.toLocaleString()
          )}
        </td>
        <td className="px-2 py-0.5 text-xs text-gray-900">
          {isEditable ? (
            <input
              type="number"
              value={level.postSecondary}
              onChange={(e) => handleCellEdit(index, 'postSecondary', e.target.value)}
              className="w-full px-1 py-0 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
              min="0"
            />
          ) : (
            level.postSecondary.toLocaleString()
          )}
        </td>
        <td className="px-2 py-0.5 text-xs text-gray-900">
          {isEditable ? (
            <input
              type="number"
              value={level.levelGain}
              onChange={(e) => handleCellEdit(index, 'levelGain', e.target.value)}
              className="w-full px-1 py-0 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
              min="0"
            />
          ) : (
            level.levelGain.toLocaleString()
          )}
        </td>
        <td className="px-2 py-0.5 text-xs text-gray-900">
          {isEditable ? (
            <input
              type="number"
              value={level.anyOutcome}
              onChange={(e) => handleCellEdit(index, 'anyOutcome', e.target.value)}
              className="w-full px-1 py-0 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
              min="0"
            />
          ) : (
            level.anyOutcome.toLocaleString()
          )}
        </td>

        {/* Slider Control */}
        {isEditable && (
          <td className="px-2 py-0.5 border-l-2 border-blue-100">
            <SliderCell
              value={level.percentChange}
              onChange={(val) => handlePercentChange(index, val)}
            />
          </td>
        )}
        {!isEditable && <td className="px-2 py-0.5 border-l-2 border-blue-100"></td>}

        {/* Projected Data - Read Only */}
        <td className="px-2 py-0.5 text-xs font-medium text-blue-600 bg-blue-50">
          {projected.served.toLocaleString()}
        </td>
        <td className="px-2 py-0.5 text-xs font-medium text-blue-600 bg-blue-50">
          {projected.employment.toLocaleString()}
        </td>
        <td className="px-2 py-0.5 text-xs font-medium text-blue-600 bg-blue-50">
          {projected.hse.toLocaleString()}
        </td>
        <td className="px-2 py-0.5 text-xs font-medium text-blue-600 bg-blue-50">
          {projected.postSecondary.toLocaleString()}
        </td>
        <td className="px-2 py-0.5 text-xs font-medium text-blue-600 bg-blue-50">
          {projected.levelGain.toLocaleString()}
        </td>
        <td className="px-2 py-0.5 text-xs font-medium text-blue-600 bg-blue-50">
          {projected.anyOutcome.toLocaleString()}
        </td>
      </tr>
    );
  };

  const renderSubtotalRow = (label: string, baseline: LevelData, projected: any) => (
    <tr key={label} className="bg-gray-100 font-semibold">
      <td className="px-2 py-0.5 text-xs text-gray-900 sticky left-0 bg-gray-100 border-r border-gray-300">
        {label}
      </td>
      <td className="px-2 py-0.5 text-xs text-gray-900">{baseline.served.toLocaleString()}</td>
      <td className="px-2 py-0.5 text-xs text-gray-900">{baseline.employment.toLocaleString()}</td>
      <td className="px-2 py-0.5 text-xs text-gray-900">{baseline.hse.toLocaleString()}</td>
      <td className="px-2 py-0.5 text-xs text-gray-900">{baseline.postSecondary.toLocaleString()}</td>
      <td className="px-2 py-0.5 text-xs text-gray-900">{baseline.levelGain.toLocaleString()}</td>
      <td className="px-2 py-0.5 text-xs text-gray-900">{baseline.anyOutcome.toLocaleString()}</td>
      <td className="px-2 py-0.5 border-l-2 border-blue-200"></td>
      <td className="px-2 py-0.5 text-xs font-bold text-blue-700 bg-blue-100">{projected.served.toLocaleString()}</td>
      <td className="px-2 py-0.5 text-xs font-bold text-blue-700 bg-blue-100">{projected.employment.toLocaleString()}</td>
      <td className="px-2 py-0.5 text-xs font-bold text-blue-700 bg-blue-100">{projected.hse.toLocaleString()}</td>
      <td className="px-2 py-0.5 text-xs font-bold text-blue-700 bg-blue-100">{projected.postSecondary.toLocaleString()}</td>
      <td className="px-2 py-0.5 text-xs font-bold text-blue-700 bg-blue-100">{projected.levelGain.toLocaleString()}</td>
      <td className="px-2 py-0.5 text-xs font-bold text-blue-700 bg-blue-100">{projected.anyOutcome.toLocaleString()}</td>
    </tr>
  );

  const handleResetAll = () => {
    setMasterPercent(0);
    onResetAll();
  };

  const handleGenerateAdvocacyPrompt = () => {
    if (!region || !cutType) {
      alert('Please fill in both the region and cut type fields.');
      return;
    }

    const servedChange = overall.projected.served - overall.baseline.served;
    const employmentChange = overall.projected.employment - overall.baseline.employment;
    const hseChange = overall.projected.hse - overall.baseline.hse;
    const postSecondaryChange = overall.projected.postSecondary - overall.baseline.postSecondary;
    const levelGainChange = overall.projected.levelGain - overall.baseline.levelGain;

    const prompt = `# Role and Objective
You are an advocacy content generator. Generate persuasive, data-driven advocacy materials in clean Markdown format to oppose or support a PROPOSED budget change that has NOT yet occurred. All output must be in Markdown format, not JSON.

# CRITICAL FRAMING
This is about a BUDGET PROPOSAL, not something that has already happened:
- ${servedChange < 0 ? 'OPPOSE' : 'SUPPORT'} a proposed ${cutType} funding ${servedChange < 0 ? 'cut' : 'increase'}
- The impacts are PROJECTED/ESTIMATED if the proposal passes
- Use language like "would," "could," "is projected to," "threatens to," "proposes to"
- Make clear this can still be prevented/supported through advocacy
- Create urgency: lawmakers are considering this NOW and need to hear from constituents

# Data Points Provided - PROJECTED IMPACTS IF PROPOSAL PASSES
- **Number Served Change**: ${servedChange} people (projected)
- **Employment Outcomes Change**: ${employmentChange} people (projected)
- **HSE/GED Outcomes Change**: ${hseChange} people (projected)
- **Postsecondary Transitions Change**: ${postSecondaryChange} people (projected)
- **Level Gains Change**: ${levelGainChange} people (projected)
- **Region**: ${region}
- **Funding Source**: ${cutType}

# Legislator Targeting Rules
**CRITICAL**: Base ALL legislator recommendations ONLY on the funding source:

- **Federal Funding**: Contact ONLY U.S. Senators and U.S. Representatives for ${region}
  - Research their current positions on education funding
  - Provide direct contact links (phone, web contact form, email)
  - Note if they sit on relevant committees (Education, Appropriations, etc.)
  - Tailor talking points to their known priorities and voting record

- **State Funding**: Contact ONLY State Senators, State Representatives, and the Governor for ${region}
  - Research their positions on education and workforce development
  - Provide direct contact links
  - Note committee assignments
  - Tailor talking points to state-level priorities

- **City Funding**: Contact ONLY the Mayor and City Council members for ${region}
  - Research their positions on education and workforce programs
  - Provide direct contact links
  - Tailor talking points to local priorities

# Output Format - MARKDOWN ONLY

Generate a complete Markdown document with the following sections:

## 1. Letter to Policy Maker
A formal letter (400-500 words) addressing the appropriate officials based on funding source. Use actual names and titles if available for ${region}. Frame as ${servedChange < 0 ? 'opposing a proposed cut' : 'supporting a proposed increase'}. Use future-tense language ("would impact," "threatens to," "is projected to"). Quantify all PROJECTED impacts using the provided data.

## 2. Social Media Posts

### Facebook Posts (5 total)
Each 1-2 sentences, focused on local impact. Frame as a proposal that can still be stopped/supported. Include relevant hashtags. Use urgent language like "proposed cuts would..." or "contact your rep NOW."

### Twitter/X Posts (20 total)
Each under 280 characters. Mix of statistics, human impact, and calls to action. Frame as PROPOSED changes. Include hashtags. Create urgency.

## 3. Op-Ed
A 500-600 word newspaper opinion piece. Professional, persuasive, data-driven. Suitable for local newspapers in ${region}. Frame the entire piece around a PROPOSED budget change under consideration. Make clear these are projected impacts if the proposal passes and that action NOW can prevent/support it.

## 4. Legislators to Contact

**IMPORTANT**: List ONLY legislators with jurisdiction over ${cutType} funding.

For each legislator, provide:
- **Name and Title**
- **Why contact them** (committee assignments, voting record, known positions)
- **Likely position** (Supportive/Neutral/Opposed based on public record)
- **Contact information**:
  - Phone number
  - Website contact form URL
  - Email (if public)
  - Office address
- **Tailored talking points** (3-5 bullets specific to this legislator's priorities)
  - Frame as "This proposed ${servedChange < 0 ? 'cut' : 'increase'} would..."
  - Use future tense and conditional language
  - Emphasize they can still vote to prevent/support this

### Research Requirements:
1. Look up actual current legislators for ${region}
2. Verify their committee assignments
3. Research their voting record on education/workforce issues
4. Identify their key priorities and donor base
5. Craft talking points that align with their stated values while making the case for adult education funding

## 5. Advocacy Toolkit

### Key Messages
- 3-5 core messages tailored to ${cutType} funding level
- Each message should include specific PROJECTED data from the provided numbers
- Frame as "The proposed budget ${servedChange < 0 ? 'cuts' : 'increases'} would..."
- Emphasize this is preventable/achievable through constituent action

### Sample Social Media Graphics Ideas
- Suggest 3-4 graphic concepts with specific text overlays using the data
- Use language like "PROPOSED cuts threaten..." or "SUPPORT the proposal to..."

### Community Organizing Tips
- 2-3 specific actions supporters can take locally in ${region}
- Emphasize timing: contact legislators BEFORE the vote

# Style Guidelines
- Use actual data provided (no "Data not provided" placeholders)
- Write for ${region} specifically - use local references
- Be passionate but professional
- Use active voice with future/conditional tense ("would," "could," "threatens to," "is projected to")
- Include specific numbers with units
- Make the human impact clear
- Create urgency: this is being decided NOW
- Provide clear, actionable next steps
- **NEVER write as if the cuts/increases already happened**
- Frame as: "If this proposal passes..." or "This proposal would..."

# Critical Requirements
- Output ONLY in Markdown format
- NO JSON structure
- NO placeholder text - if you don't have specific data, calculate reasonable estimates based on provided numbers
- Legislator contact info must be accurate and current
- Talking points must be genuinely tailored to each legislator's known positions
- All recommendations must match the ${cutType} funding jurisdiction
- **ALL language must frame this as a PROPOSED change that hasn't happened yet**
- Create sense of urgency: lawmakers need to hear from constituents NOW

Generate the complete Markdown document now.`;

    setGeneratedPrompt(prompt);
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(generatedPrompt);
    alert('Prompt copied to clipboard!');
  };

  return (
    <>
    <div className="bg-white rounded-lg shadow-sm">
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Baseline & Projected Outcomes</h2>
        <button
          onClick={handleResetAll}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Reset All Projections
        </button>
      </div>

      <div className="overflow-x-auto max-h-[calc(100vh-300px)] overflow-y-auto">
        <table className="w-full border-collapse relative">
          <thead className="bg-gray-50 sticky top-0 z-20">
            <tr>
              <th className="px-2 py-1 text-left text-[10px] font-semibold text-gray-600 uppercase tracking-tight border-b-2 border-gray-300 sticky left-0 z-30 bg-gray-50" rowSpan={2}>
                Level
              </th>
              <th className="px-2 py-1 text-center text-[10px] font-semibold text-gray-600 uppercase tracking-tight border-b border-gray-300" colSpan={6}>
                Baseline
              </th>
              <th className="px-2 py-1 text-center text-[10px] font-semibold text-blue-700 uppercase tracking-tight border-b border-l-2 border-blue-200 border-gray-300" colSpan={1}>
                Control
              </th>
              <th className="px-2 py-1 text-center text-[10px] font-semibold text-blue-700 uppercase tracking-tight border-b border-gray-300 bg-blue-50" colSpan={6}>
                Projected
              </th>
            </tr>
            <tr>
              <th className="px-2 py-0.5 text-left text-[10px] font-medium text-gray-600 border-b-2 border-gray-300 bg-gray-50">Served</th>
              <th className="px-2 py-0.5 text-left text-[10px] font-medium text-gray-600 border-b-2 border-gray-300 bg-gray-50"># Employment Outcomes</th>
              <th className="px-2 py-0.5 text-left text-[10px] font-medium text-gray-600 border-b-2 border-gray-300 bg-gray-50"># HSE</th>
              <th className="px-2 py-0.5 text-left text-[10px] font-medium text-gray-600 border-b-2 border-gray-300 bg-gray-50"># Postsecondary</th>
              <th className="px-2 py-0.5 text-left text-[10px] font-medium text-gray-600 border-b-2 border-gray-300 bg-gray-50"># Level Gains</th>
              <th className="px-2 py-0.5 text-left text-[10px] font-medium text-gray-600 border-b-2 border-gray-300 bg-gray-50"># Meeting Any Outcome</th>
              <th className="px-2 py-0.5 text-center text-[10px] font-medium text-blue-700 border-b-2 border-l-2 border-blue-200 border-gray-300 bg-gray-50">% Chg</th>
              <th className="px-2 py-0.5 text-left text-[10px] font-medium text-blue-700 border-b-2 border-gray-300 bg-blue-50">Served</th>
              <th className="px-2 py-0.5 text-left text-[10px] font-medium text-blue-700 border-b-2 border-gray-300 bg-blue-50"># Employment Outcomes</th>
              <th className="px-2 py-0.5 text-left text-[10px] font-medium text-blue-700 border-b-2 border-gray-300 bg-blue-50"># HSE</th>
              <th className="px-2 py-0.5 text-left text-[10px] font-medium text-blue-700 border-b-2 border-gray-300 bg-blue-50"># Postsecondary</th>
              <th className="px-2 py-0.5 text-left text-[10px] font-medium text-blue-700 border-b-2 border-gray-300 bg-blue-50"># Level Gains</th>
              <th className="px-2 py-0.5 text-left text-[10px] font-medium text-blue-700 border-b-2 border-gray-300 bg-blue-50"># Meeting Any Outcome</th>
            </tr>
            {/* Master Control Row */}
            <tr className="bg-blue-50 border-b-2 border-blue-300">
              <td className="px-2 py-2 text-xs font-semibold text-blue-900 sticky left-0 bg-blue-50 z-30" colSpan={7}>
                Master Control (Apply to All Levels):
              </td>
              <td className="px-2 py-2 border-l-2 border-blue-200 bg-blue-50">
                <SliderCell
                  value={masterPercent}
                  onChange={handleMasterPercentChange}
                />
              </td>
              <td className="px-2 py-2 bg-blue-50" colSpan={6}></td>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {/* ABE Levels */}
            {levels.filter(l => l.level.startsWith('ABE')).map((level, idx) => {
              const actualIndex = levels.findIndex(l => l.level === level.level);
              return renderDataRow(level, actualIndex);
            })}
            {renderSubtotalRow('Total ABE', abeTotal.baseline, abeTotal.projected)}

            {/* ESL Levels */}
            {levels.filter(l => l.level.startsWith('ESL')).map((level, idx) => {
              const actualIndex = levels.findIndex(l => l.level === level.level);
              return renderDataRow(level, actualIndex);
            })}
            {renderSubtotalRow('Total ESL', eslTotal.baseline, eslTotal.projected)}

            {/* Overall Total */}
            {renderSubtotalRow('OVERALL', overall.baseline as any, overall.projected)}
          </tbody>
          <tfoot className="bg-gray-50 sticky bottom-0">
            <tr className="border-t-2 border-gray-300">
              <td className="px-2 py-0.5 text-xs font-semibold text-gray-700 sticky left-0 bg-gray-50">%</td>
              <td className="px-2 py-0.5 text-xs text-gray-500 bg-gray-50">—</td>
              <td className="px-2 py-0.5 text-xs font-medium text-gray-700 bg-gray-50">{formatPercentage(overall.baselinePercentages.employment)}</td>
              <td className="px-2 py-0.5 text-xs font-medium text-gray-700 bg-gray-50">{formatPercentage(overall.baselinePercentages.hse)}</td>
              <td className="px-2 py-0.5 text-xs font-medium text-gray-700 bg-gray-50">{formatPercentage(overall.baselinePercentages.postSecondary)}</td>
              <td className="px-2 py-0.5 text-xs font-medium text-gray-700 bg-gray-50">{formatPercentage(overall.baselinePercentages.levelGain)}</td>
              <td className="px-2 py-0.5 text-xs font-medium text-gray-700 bg-gray-50">{formatPercentage(overall.baselinePercentages.anyOutcome)}</td>
              <td className="px-2 py-0.5 border-l-2 border-blue-200 bg-gray-50"></td>
              <td className="px-2 py-0.5 text-xs text-gray-500 bg-blue-50">—</td>
              <td className="px-2 py-0.5 text-xs font-bold text-blue-700 bg-blue-50">{formatPercentage(overall.projectedPercentages.employment)}</td>
              <td className="px-2 py-0.5 text-xs font-bold text-blue-700 bg-blue-50">{formatPercentage(overall.projectedPercentages.hse)}</td>
              <td className="px-2 py-0.5 text-xs font-bold text-blue-700 bg-blue-50">{formatPercentage(overall.projectedPercentages.postSecondary)}</td>
              <td className="px-2 py-0.5 text-xs font-bold text-blue-700 bg-blue-50">{formatPercentage(overall.projectedPercentages.levelGain)}</td>
              <td className="px-2 py-0.5 text-xs font-bold text-blue-700 bg-blue-50">{formatPercentage(overall.projectedPercentages.anyOutcome)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>

    {/* Buttons */}
    <div className="flex justify-center gap-4 mt-4">
      <button
        onClick={() => setShowPublishTable(!showPublishTable)}
        className="px-6 py-3 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
      >
        {showPublishTable ? 'Hide Published Table' : 'Publish in Table'}
      </button>
      <button
        onClick={() => setShowAdvocacyDialog(true)}
        className="px-6 py-3 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
      >
        Generate Prompt for Advocacy
      </button>
    </div>

    {/* Advocacy Dialog */}
    {showAdvocacyDialog && (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-xl p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Generate Advocacy Prompt</h2>

          {!generatedPrompt ? (
            <>
              <p className="text-sm text-gray-600 mb-4">
                Please provide the following information to generate your advocacy prompt:
              </p>

              <div className="space-y-4">
                <div>
                  <label htmlFor="region" className="block text-sm font-medium text-gray-700 mb-1">
                    Region (e.g., City, County, or State) <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="region"
                    type="text"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    placeholder="Enter region or location"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label htmlFor="cutType" className="block text-sm font-medium text-gray-700 mb-1">
                    Type of Proposed Cut or Increase <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="cutType"
                    value={cutType}
                    onChange={(e) => setCutType(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select cut type</option>
                    <option value="Federal">Federal</option>
                    <option value="State">State</option>
                    <option value="City">City</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => {
                    setShowAdvocacyDialog(false);
                    setRegion('');
                    setCutType('');
                  }}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Cancel
                </button>
                <button
                  onClick={handleGenerateAdvocacyPrompt}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Generate Prompt
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="text-sm text-gray-600 mb-4">
                Your advocacy prompt has been generated. Copy it and paste into an LLM like ChatGPT.
              </p>

              <div className="bg-gray-50 border border-gray-300 rounded-md p-4 mb-4 max-h-96 overflow-y-auto">
                <pre className="text-xs whitespace-pre-wrap font-mono">{generatedPrompt}</pre>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => {
                    setShowAdvocacyDialog(false);
                    setGeneratedPrompt('');
                    setRegion('');
                    setCutType('');
                  }}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Close
                </button>
                <button
                  onClick={handleCopyPrompt}
                  className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                >
                  Copy to Clipboard
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    )}

    {/* Published Table */}
    {showPublishTable && (
      <div className="bg-white rounded-lg shadow-lg p-6 mt-4">
        <h2 className="text-lg font-bold text-gray-900 mb-3 text-center">Student Program Outcome Results</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-400" style={{ fontSize: '11px' }}>
            <thead>
              <tr className="bg-gray-100" style={{ height: '14px' }}>
                <th className="border border-gray-400 px-2 py-0.5 text-left font-bold text-gray-900">Level</th>
                <th className="border border-gray-400 px-2 py-0.5 text-center font-bold text-gray-900" colSpan={6}>Baseline</th>
                <th className="border border-gray-400 px-2 py-0.5 text-center font-bold text-gray-900">% Change</th>
                <th className="border border-gray-400 px-2 py-0.5 text-center font-bold text-gray-900" colSpan={6}>Projected</th>
              </tr>
              <tr className="bg-gray-50" style={{ height: '14px' }}>
                <th className="border border-gray-400 px-2 py-0.5 text-left font-semibold text-gray-700"></th>
                <th className="border border-gray-400 px-2 py-0.5 text-center font-semibold text-gray-700">Served</th>
                <th className="border border-gray-400 px-2 py-0.5 text-center font-semibold text-gray-700">Employment</th>
                <th className="border border-gray-400 px-2 py-0.5 text-center font-semibold text-gray-700">HSE</th>
                <th className="border border-gray-400 px-2 py-0.5 text-center font-semibold text-gray-700">Post-Secondary</th>
                <th className="border border-gray-400 px-2 py-0.5 text-center font-semibold text-gray-700">Level Gain</th>
                <th className="border border-gray-400 px-2 py-0.5 text-center font-semibold text-gray-700">Any Outcome</th>
                <th className="border border-gray-400 px-2 py-0.5 text-center font-semibold text-gray-700"></th>
                <th className="border border-gray-400 px-2 py-0.5 text-center font-semibold text-gray-700">Served</th>
                <th className="border border-gray-400 px-2 py-0.5 text-center font-semibold text-gray-700">Employment</th>
                <th className="border border-gray-400 px-2 py-0.5 text-center font-semibold text-gray-700">HSE</th>
                <th className="border border-gray-400 px-2 py-0.5 text-center font-semibold text-gray-700">Post-Secondary</th>
                <th className="border border-gray-400 px-2 py-0.5 text-center font-semibold text-gray-700">Level Gain</th>
                <th className="border border-gray-400 px-2 py-0.5 text-center font-semibold text-gray-700">Any Outcome</th>
              </tr>
            </thead>
            <tbody>
              {/* ABE Levels */}
              {levels.filter(l => l.level.startsWith('ABE')).map((level) => {
                const projected = calculateProjectedLevel(level);
                return (
                  <tr key={level.level} className="hover:bg-gray-50" style={{ height: '14px' }}>
                    <td className="border border-gray-400 px-2 py-0 font-medium text-gray-900">{level.level}</td>
                    <td className="border border-gray-400 px-2 py-0 text-center">{level.served.toLocaleString()}</td>
                    <td className="border border-gray-400 px-2 py-0 text-center">{level.employment.toLocaleString()}</td>
                    <td className="border border-gray-400 px-2 py-0 text-center">{level.hse.toLocaleString()}</td>
                    <td className="border border-gray-400 px-2 py-0 text-center">{level.postSecondary.toLocaleString()}</td>
                    <td className="border border-gray-400 px-2 py-0 text-center">{level.levelGain.toLocaleString()}</td>
                    <td className="border border-gray-400 px-2 py-0 text-center">{level.anyOutcome.toLocaleString()}</td>
                    <td className="border border-gray-400 px-2 py-0 text-center font-medium" style={{ color: level.percentChange === 0 ? '#6b7280' : level.percentChange > 0 ? '#10b981' : '#ef4444' }}>
                      {level.percentChange > 0 ? '+' : ''}{level.percentChange}%
                    </td>
                    <td className="border border-gray-400 px-2 py-0 text-center font-medium text-blue-700">{projected.served.toLocaleString()}</td>
                    <td className="border border-gray-400 px-2 py-0 text-center font-medium text-blue-700">{projected.employment.toLocaleString()}</td>
                    <td className="border border-gray-400 px-2 py-0 text-center font-medium text-blue-700">{projected.hse.toLocaleString()}</td>
                    <td className="border border-gray-400 px-2 py-0 text-center font-medium text-blue-700">{projected.postSecondary.toLocaleString()}</td>
                    <td className="border border-gray-400 px-2 py-0 text-center font-medium text-blue-700">{projected.levelGain.toLocaleString()}</td>
                    <td className="border border-gray-400 px-2 py-0 text-center font-medium text-blue-700">{projected.anyOutcome.toLocaleString()}</td>
                  </tr>
                );
              })}

              {/* Total ABE */}
              <tr className="bg-gray-200 font-bold" style={{ height: '14px' }}>
                <td className="border border-gray-400 px-2 py-0 text-gray-900">Total ABE</td>
                <td className="border border-gray-400 px-2 py-0 text-center">{abeTotal.baseline.served.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center">{abeTotal.baseline.employment.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center">{abeTotal.baseline.hse.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center">{abeTotal.baseline.postSecondary.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center">{abeTotal.baseline.levelGain.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center">{abeTotal.baseline.anyOutcome.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center"></td>
                <td className="border border-gray-400 px-2 py-0 text-center font-bold text-blue-700">{abeTotal.projected.served.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center font-bold text-blue-700">{abeTotal.projected.employment.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center font-bold text-blue-700">{abeTotal.projected.hse.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center font-bold text-blue-700">{abeTotal.projected.postSecondary.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center font-bold text-blue-700">{abeTotal.projected.levelGain.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center font-bold text-blue-700">{abeTotal.projected.anyOutcome.toLocaleString()}</td>
              </tr>

              {/* ESL Levels */}
              {levels.filter(l => l.level.startsWith('ESL')).map((level) => {
                const projected = calculateProjectedLevel(level);
                return (
                  <tr key={level.level} className="hover:bg-gray-50" style={{ height: '14px' }}>
                    <td className="border border-gray-400 px-2 py-0 font-medium text-gray-900">{level.level}</td>
                    <td className="border border-gray-400 px-2 py-0 text-center">{level.served.toLocaleString()}</td>
                    <td className="border border-gray-400 px-2 py-0 text-center">{level.employment.toLocaleString()}</td>
                    <td className="border border-gray-400 px-2 py-0 text-center">{level.hse.toLocaleString()}</td>
                    <td className="border border-gray-400 px-2 py-0 text-center">{level.postSecondary.toLocaleString()}</td>
                    <td className="border border-gray-400 px-2 py-0 text-center">{level.levelGain.toLocaleString()}</td>
                    <td className="border border-gray-400 px-2 py-0 text-center">{level.anyOutcome.toLocaleString()}</td>
                    <td className="border border-gray-400 px-2 py-0 text-center font-medium" style={{ color: level.percentChange === 0 ? '#6b7280' : level.percentChange > 0 ? '#10b981' : '#ef4444' }}>
                      {level.percentChange > 0 ? '+' : ''}{level.percentChange}%
                    </td>
                    <td className="border border-gray-400 px-2 py-0 text-center font-medium text-blue-700">{projected.served.toLocaleString()}</td>
                    <td className="border border-gray-400 px-2 py-0 text-center font-medium text-blue-700">{projected.employment.toLocaleString()}</td>
                    <td className="border border-gray-400 px-2 py-0 text-center font-medium text-blue-700">{projected.hse.toLocaleString()}</td>
                    <td className="border border-gray-400 px-2 py-0 text-center font-medium text-blue-700">{projected.postSecondary.toLocaleString()}</td>
                    <td className="border border-gray-400 px-2 py-0 text-center font-medium text-blue-700">{projected.levelGain.toLocaleString()}</td>
                    <td className="border border-gray-400 px-2 py-0 text-center font-medium text-blue-700">{projected.anyOutcome.toLocaleString()}</td>
                  </tr>
                );
              })}

              {/* Total ESL */}
              <tr className="bg-gray-200 font-bold" style={{ height: '14px' }}>
                <td className="border border-gray-400 px-2 py-0 text-gray-900">Total ESL</td>
                <td className="border border-gray-400 px-2 py-0 text-center">{eslTotal.baseline.served.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center">{eslTotal.baseline.employment.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center">{eslTotal.baseline.hse.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center">{eslTotal.baseline.postSecondary.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center">{eslTotal.baseline.levelGain.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center">{eslTotal.baseline.anyOutcome.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center"></td>
                <td className="border border-gray-400 px-2 py-0 text-center font-bold text-blue-700">{eslTotal.projected.served.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center font-bold text-blue-700">{eslTotal.projected.employment.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center font-bold text-blue-700">{eslTotal.projected.hse.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center font-bold text-blue-700">{eslTotal.projected.postSecondary.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center font-bold text-blue-700">{eslTotal.projected.levelGain.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center font-bold text-blue-700">{eslTotal.projected.anyOutcome.toLocaleString()}</td>
              </tr>

              {/* OVERALL */}
              <tr className="bg-gray-300 font-bold" style={{ height: '14px' }}>
                <td className="border border-gray-400 px-2 py-0 text-gray-900">OVERALL</td>
                <td className="border border-gray-400 px-2 py-0 text-center">{overall.baseline.served.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center">{overall.baseline.employment.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center">{overall.baseline.hse.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center">{overall.baseline.postSecondary.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center">{overall.baseline.levelGain.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center">{overall.baseline.anyOutcome.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center"></td>
                <td className="border border-gray-400 px-2 py-0 text-center font-bold text-blue-700">{overall.projected.served.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center font-bold text-blue-700">{overall.projected.employment.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center font-bold text-blue-700">{overall.projected.hse.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center font-bold text-blue-700">{overall.projected.postSecondary.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center font-bold text-blue-700">{overall.projected.levelGain.toLocaleString()}</td>
                <td className="border border-gray-400 px-2 py-0 text-center font-bold text-blue-700">{overall.projected.anyOutcome.toLocaleString()}</td>
              </tr>

              {/* Increase/Decrease */}
              <tr className="bg-gray-200 font-semibold" style={{ height: '14px' }}>
                <td className="border border-gray-400 px-2 py-0 text-gray-900">Increase/Decrease</td>
                <td className="border border-gray-400 px-2 py-0 text-center">—</td>
                <td className="border border-gray-400 px-2 py-0 text-center">—</td>
                <td className="border border-gray-400 px-2 py-0 text-center">—</td>
                <td className="border border-gray-400 px-2 py-0 text-center">—</td>
                <td className="border border-gray-400 px-2 py-0 text-center">—</td>
                <td className="border border-gray-400 px-2 py-0 text-center">—</td>
                <td className="border border-gray-400 px-2 py-0 text-center"></td>
                <td className="border border-gray-400 px-2 py-0 text-center font-semibold" style={{ color: (overall.projected.served - overall.baseline.served) === 0 ? '#6b7280' : (overall.projected.served - overall.baseline.served) > 0 ? '#10b981' : '#ef4444' }}>
                  {(overall.projected.served - overall.baseline.served) > 0 ? '+' : ''}{(overall.projected.served - overall.baseline.served).toLocaleString()}
                </td>
                <td className="border border-gray-400 px-2 py-0 text-center font-semibold" style={{ color: (overall.projected.employment - overall.baseline.employment) === 0 ? '#6b7280' : (overall.projected.employment - overall.baseline.employment) > 0 ? '#10b981' : '#ef4444' }}>
                  {(overall.projected.employment - overall.baseline.employment) > 0 ? '+' : ''}{(overall.projected.employment - overall.baseline.employment).toLocaleString()}
                </td>
                <td className="border border-gray-400 px-2 py-0 text-center font-semibold" style={{ color: (overall.projected.hse - overall.baseline.hse) === 0 ? '#6b7280' : (overall.projected.hse - overall.baseline.hse) > 0 ? '#10b981' : '#ef4444' }}>
                  {(overall.projected.hse - overall.baseline.hse) > 0 ? '+' : ''}{(overall.projected.hse - overall.baseline.hse).toLocaleString()}
                </td>
                <td className="border border-gray-400 px-2 py-0 text-center font-semibold" style={{ color: (overall.projected.postSecondary - overall.baseline.postSecondary) === 0 ? '#6b7280' : (overall.projected.postSecondary - overall.baseline.postSecondary) > 0 ? '#10b981' : '#ef4444' }}>
                  {(overall.projected.postSecondary - overall.baseline.postSecondary) > 0 ? '+' : ''}{(overall.projected.postSecondary - overall.baseline.postSecondary).toLocaleString()}
                </td>
                <td className="border border-gray-400 px-2 py-0 text-center font-semibold" style={{ color: (overall.projected.levelGain - overall.baseline.levelGain) === 0 ? '#6b7280' : (overall.projected.levelGain - overall.baseline.levelGain) > 0 ? '#10b981' : '#ef4444' }}>
                  {(overall.projected.levelGain - overall.baseline.levelGain) > 0 ? '+' : ''}{(overall.projected.levelGain - overall.baseline.levelGain).toLocaleString()}
                </td>
                <td className="border border-gray-400 px-2 py-0 text-center font-semibold" style={{ color: (overall.projected.anyOutcome - overall.baseline.anyOutcome) === 0 ? '#6b7280' : (overall.projected.anyOutcome - overall.baseline.anyOutcome) > 0 ? '#10b981' : '#ef4444' }}>
                  {(overall.projected.anyOutcome - overall.baseline.anyOutcome) > 0 ? '+' : ''}{(overall.projected.anyOutcome - overall.baseline.anyOutcome).toLocaleString()}
                </td>
              </tr>

              {/* Percentages */}
              <tr className="bg-gray-100 font-semibold" style={{ height: '14px' }}>
                <td className="border border-gray-400 px-2 py-0 text-gray-900">Percentages</td>
                <td className="border border-gray-400 px-2 py-0 text-center">—</td>
                <td className="border border-gray-400 px-2 py-0 text-center">{formatPercentage(overall.baselinePercentages.employment)}</td>
                <td className="border border-gray-400 px-2 py-0 text-center">{formatPercentage(overall.baselinePercentages.hse)}</td>
                <td className="border border-gray-400 px-2 py-0 text-center">{formatPercentage(overall.baselinePercentages.postSecondary)}</td>
                <td className="border border-gray-400 px-2 py-0 text-center">{formatPercentage(overall.baselinePercentages.levelGain)}</td>
                <td className="border border-gray-400 px-2 py-0 text-center">{formatPercentage(overall.baselinePercentages.anyOutcome)}</td>
                <td className="border border-gray-400 px-2 py-0 text-center"></td>
                <td className="border border-gray-400 px-2 py-0 text-center">—</td>
                <td className="border border-gray-400 px-2 py-0 text-center font-bold text-blue-700">{formatPercentage(overall.projectedPercentages.employment)}</td>
                <td className="border border-gray-400 px-2 py-0 text-center font-bold text-blue-700">{formatPercentage(overall.projectedPercentages.hse)}</td>
                <td className="border border-gray-400 px-2 py-0 text-center font-bold text-blue-700">{formatPercentage(overall.projectedPercentages.postSecondary)}</td>
                <td className="border border-gray-400 px-2 py-0 text-center font-bold text-blue-700">{formatPercentage(overall.projectedPercentages.levelGain)}</td>
                <td className="border border-gray-400 px-2 py-0 text-center font-bold text-blue-700">{formatPercentage(overall.projectedPercentages.anyOutcome)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-gray-600 mt-4 text-center">
          This table can be copied and pasted into a spreadsheet or screenshot for presentations.
        </p>
      </div>
    )}
    </>
  );
}
