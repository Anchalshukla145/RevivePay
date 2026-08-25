import React from 'react';
import { Sparkles, BrainCircuit, CheckCircle, Percent, AlertCircle } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';

const AIAnalysisCard = ({ analysis }) => {
  if (!analysis) return null;

  const confidencePct = Math.round(analysis.confidence * 100);

  const getActionLabel = (act) => {
    if (!act) return '';
    return act.replace(/_/g, ' ');
  };

  return (
    <div className="bg-gradient-to-br from-brand-50/50 to-purple-50/20 border border-brand-100 rounded-2xl p-6 shadow-xs space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-brand-100/50">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-brand-600" />
          <h3 className="text-sm font-semibold text-brand-900 font-sans tracking-wide">
            AI Recovery Analysis
          </h3>
        </div>
        <div className="bg-brand-100/60 text-brand-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
          Mock reasoning engine
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Left info column */}
        <div className="md:col-span-2 space-y-4 text-xs">
          <div>
            <h4 className="font-semibold text-slate-400 uppercase tracking-wider text-[9px] mb-1">
              Probable Cause
            </h4>
            <p className="text-brand-900 leading-relaxed font-medium">
              {analysis.reason}
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-slate-400 uppercase tracking-wider text-[9px] mb-1">
              Suggested Strategy
            </h4>
            <p className="text-brand-700 leading-relaxed font-semibold">
              {analysis.recommendation}
            </p>
          </div>

          <div className="bg-white/80 border border-brand-100/30 p-3 rounded-xl">
            <h4 className="font-semibold text-slate-400 uppercase tracking-wider text-[9px] mb-1 flex items-center">
              <BrainCircuit className="w-3.5 h-3.5 text-brand-500 mr-1.5" />
              Recommendation Explanation
            </h4>
            <p className="text-slate-600 text-[11px] leading-relaxed italic">
              "{analysis.explanation}"
            </p>
          </div>
        </div>

        {/* Right metrics column */}
        <div className="bg-white border border-slate-100 rounded-xl p-4 flex flex-col justify-between items-center text-center shadow-xs">
          <div className="space-y-1">
            <h4 className="font-semibold text-slate-400 uppercase tracking-wider text-[9px]">
              Recommendation Action
            </h4>
            <p className="text-sm font-bold text-brand-900 uppercase tracking-tight">
              {getActionLabel(analysis.recommendedAction)}
            </p>
          </div>

          <div className="my-3 flex items-center justify-center relative">
            {/* Circular Progress Mockup */}
            <div className="w-20 h-20 rounded-full border-4 border-slate-100 border-t-brand-500 flex flex-col items-center justify-center shadow-inner">
              <span className="text-lg font-extrabold text-brand-900 tracking-tighter">
                {confidencePct}%
              </span>
              <span className="text-[8px] text-slate-400 uppercase font-bold">Conf.</span>
            </div>
          </div>

          <div className="space-y-0.5">
            <h4 className="font-semibold text-slate-400 uppercase tracking-wider text-[9px]">
              Expected Recovery
            </h4>
            <p className="text-base font-extrabold text-emerald-600">
              {formatCurrency(analysis.expectedRecovery)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAnalysisCard;
