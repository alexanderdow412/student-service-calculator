'use client';

interface SliderCellProps {
  value: number; // Current percentage change (-100 to 200)
  onChange: (value: number) => void;
  disabled?: boolean;
}

export default function SliderCell({ value, onChange, disabled = false }: SliderCellProps) {
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(Number(e.target.value));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    if (!isNaN(val)) {
      onChange(Math.max(-100, Math.min(200, val)));
    }
  };

  const displayValue = value > 0 ? `+${value}` : value;

  // Calculate gradient with red on left (negative), gray at center (0%), green on right (positive)
  // Range is -100 to +200 = 300 total units
  // 0% is at position 100/300 = 33.33%
  const getSliderBackground = () => {
    if (disabled) return '#e5e7eb';
    // Smooth gradient: Red (-100%) → Gray (0%) → Green (+200%)
    return `linear-gradient(to right, #ef4444 0%, #f87171 30%, #9ca3af 33.33%, #86efac 36%, #10b981 100%)`;
  };

  return (
    <div className="flex flex-col gap-1 py-1">
      <div className="flex items-center gap-2">
        <input
          type="range"
          min="-100"
          max="200"
          step="5"
          value={value}
          onChange={handleSliderChange}
          disabled={disabled}
          className="flex-1 h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          style={{
            background: getSliderBackground(),
          }}
        />
        <div className="flex items-center gap-0.5 min-w-[70px]">
          <input
            type="number"
            value={value}
            onChange={handleInputChange}
            disabled={disabled}
            className="w-12 px-1 py-0.5 text-xs text-right border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <span className="text-xs text-gray-600">%</span>
        </div>
      </div>
      <div className="text-[10px] text-center font-medium" style={{ color: value === 0 ? '#6b7280' : value > 0 ? '#10b981' : '#ef4444' }}>
        {displayValue}%
      </div>
    </div>
  );
}
