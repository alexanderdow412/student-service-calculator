import { SummaryTotals } from '@/lib/types';
import { formatPercentage } from '@/lib/calculations';

interface SummaryCardsProps {
  totals: SummaryTotals;
}

export default function SummaryCards({ totals }: SummaryCardsProps) {
  const cards = [
    {
      title: 'Total Served',
      baseline: totals.baseline.served.toLocaleString(),
      projected: totals.projected.served.toLocaleString(),
      change: totals.projected.served - totals.baseline.served,
    },
    {
      title: 'Any Outcome',
      baseline: totals.baseline.anyOutcome.toLocaleString(),
      projected: totals.projected.anyOutcome.toLocaleString(),
      change: totals.projected.anyOutcome - totals.baseline.anyOutcome,
    },
    {
      title: 'Any Outcome Rate',
      baseline: formatPercentage(totals.baselinePercentages.anyOutcome),
      projected: formatPercentage(totals.projectedPercentages.anyOutcome),
      change: totals.projectedPercentages.anyOutcome - totals.baselinePercentages.anyOutcome,
      isPercentage: true,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
      {cards.map((card) => (
        <div key={card.title} className="bg-white rounded-lg shadow-sm p-3">
          <h3 className="text-xs font-medium text-gray-600 mb-2">{card.title}</h3>
          <div className="space-y-1">
            <div className="flex justify-between items-baseline">
              <span className="text-[10px] text-gray-500">Baseline:</span>
              <span className="text-sm font-semibold text-gray-900">{card.baseline}</span>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="text-[10px] text-gray-500">Projected:</span>
              <span className="text-sm font-semibold text-blue-600">{card.projected}</span>
            </div>
            {card.change !== 0 && (
              <div className="pt-1 border-t border-gray-100">
                <div className="flex justify-between items-baseline">
                  <span className="text-[10px] text-gray-500">Change:</span>
                  <span
                    className={`text-xs font-medium ${
                      card.change > 0 ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {card.change > 0 ? '+' : ''}
                    {card.isPercentage
                      ? formatPercentage(Math.abs(card.change))
                      : card.change.toLocaleString()
                    }
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
