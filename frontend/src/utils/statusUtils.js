export const getStatusConfig = (status) => {
  if (!status) return { label: 'Failed', bg: 'bg-slate-100 border-slate-200 text-slate-700', dot: 'bg-slate-400' };
  
  switch (status.toUpperCase()) {
    case 'RECOVERED':
      return {
        label: 'Recovered',
        bg: 'bg-emerald-50 border border-emerald-200 text-emerald-700',
        dot: 'bg-emerald-500'
      };
    case 'RECOVERY_IN_PROGRESS':
      return {
        label: 'Recovering',
        bg: 'bg-indigo-50 border border-indigo-200 text-indigo-700',
        dot: 'bg-indigo-500 animate-ping'
      };
    case 'RECOVERY_PENDING':
      return {
        label: 'Pending',
        bg: 'bg-amber-50 border border-amber-200 text-amber-700',
        dot: 'bg-amber-500'
      };
    case 'ESCALATED':
      return {
        label: 'Escalated',
        bg: 'bg-rose-50 border border-rose-200 text-rose-700',
        dot: 'bg-rose-500'
      };
    case 'FAILED':
    default:
      return {
        label: 'Failed',
        bg: 'bg-slate-50 border border-slate-200 text-slate-600',
        dot: 'bg-slate-400'
      };
  }
};

export const getRiskConfig = (risk) => {
  if (!risk) return { label: 'Low', bg: 'bg-slate-50 text-slate-600' };
  
  switch (risk.toUpperCase()) {
    case 'HIGH':
      return {
        label: 'High Risk',
        bg: 'bg-rose-50 border border-rose-200 text-rose-700',
      };
    case 'MEDIUM':
      return {
        label: 'Medium Risk',
        bg: 'bg-amber-50 border border-amber-200 text-amber-700',
      };
    case 'LOW':
    default:
      return {
        label: 'Low Risk',
        bg: 'bg-emerald-50 border border-emerald-200 text-emerald-700',
      };
  }
};
