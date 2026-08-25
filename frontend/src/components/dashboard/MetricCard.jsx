import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const MetricCard = ({
  title,
  value,
  trend,
  trendType = 'up',
  icon: Icon,
  iconBg = 'bg-brand-50 text-brand-600'
}) => {
  const isUp = trendType === 'up';
  
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs flex items-start justify-between">
      <div className="space-y-3">
        <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase font-sans">
          {title}
        </span>
        <h3 className="text-2xl font-bold text-brand-900 tracking-tight">
          {value}
        </h3>
        
        {trend && (
          <div className="flex items-center space-x-1">
            {isUp ? (
              <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500" />
            ) : (
              <ArrowDownRight className="w-3.5 h-3.5 text-rose-500" />
            )}
            <span className={`text-xs font-semibold ${isUp ? 'text-emerald-500' : 'text-rose-500'}`}>
              {trend}
            </span>
            <span className="text-slate-400 text-[10px]">vs yesterday</span>
          </div>
        )}
      </div>

      <div className={`p-3 rounded-xl ${iconBg}`}>
        <Icon className="w-5 h-5" />
      </div>
    </div>
  );
};

export default MetricCard;
