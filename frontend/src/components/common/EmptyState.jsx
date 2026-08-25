import React from 'react';
import { AlertCircle } from 'lucide-react';

const EmptyState = ({
  title = 'No records found',
  description = 'There are no active entries to display at this time.',
  icon: Icon = AlertCircle
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed border-slate-200 rounded-xl text-center">
      <Icon className="w-10 h-10 text-slate-400 mb-3" />
      <h3 className="text-sm font-semibold text-brand-900">{title}</h3>
      <p className="text-xs text-slate-500 max-w-sm mt-1">{description}</p>
    </div>
  );
};

export default EmptyState;
