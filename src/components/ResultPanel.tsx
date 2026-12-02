import React from 'react';
import { CheckCircle2, XCircle, Info } from 'lucide-react';
import { AvailabilityDecision } from '../types';

interface ResultPanelProps {
  decision: AvailabilityDecision | null;
}

export const ResultPanel: React.FC<ResultPanelProps> = ({ decision }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-sm">
      <div className="flex items-center justify-between gap-2 mb-3">
        <h2 className="font-semibold text-slate-900 text-sm">Availability Decision</h2>
        {decision && (
          <span
            data-testid="reason-code-badge"
            className={`font-mono text-[11px] font-semibold px-2 py-0.5 rounded border ${
              decision.available
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-rose-50 text-rose-700 border-rose-200'
            }`}
          >
            {decision.reasonCode}
          </span>
        )}
      </div>

      {!decision ? (
        <div className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-600">
          <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
          <span>
            Enter a future start time (<code>HH:MM</code>) and duration (<code>1–120</code> min),
            then click <strong>Check Availability</strong>.
          </span>
        </div>
      ) : decision.available ? (
        <div
          role="status"
          data-testid="result-card"
          className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-emerald-900"
        >
          <div className="flex items-center gap-2 font-semibold text-sm">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>Available</span>
          </div>
          <p className="mt-1.5 text-xs text-emerald-800 leading-relaxed">{decision.message}</p>
        </div>
      ) : (
        <div
          role="alert"
          data-testid="result-card"
          className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-rose-900"
        >
          <div className="flex items-center gap-2 font-semibold text-sm">
            <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
            <span>Unavailable</span>
          </div>
          <p className="mt-1.5 text-xs text-rose-800 leading-relaxed">{decision.message}</p>
        </div>
      )}
    </div>
  );
};
