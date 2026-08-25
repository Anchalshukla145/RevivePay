import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, AlertTriangle, ArrowRight, Mail } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';

const RecoveryActivity = ({ activities = [], loading = false }) => {
  const getIcon = (result) => {
    if (!result) return Clock;
    
    switch (result.toUpperCase()) {
      case 'RECOVERED':
      case 'SUCCESS':
        return CheckCircle2;
      case 'REMINDER_SENT':
      case 'SEND_PAYMENT_REMINDER':
        return Mail;
      case 'ESCALATED_TO_REVIEW':
      case 'ESCALATED':
      case 'RETRY_FAILED_ESCALATED':
        return AlertTriangle;
      case 'RETRY_SCHEDULED':
      case 'PENDING':
      default:
        return Clock;
    }
  };

  const getIconColor = (result) => {
    if (!result) return 'text-amber-500 bg-amber-50';
    
    switch (result.toUpperCase()) {
      case 'RECOVERED':
      case 'SUCCESS':
        return 'text-emerald-500 bg-emerald-50';
      case 'REMINDER_SENT':
      case 'SEND_PAYMENT_REMINDER':
        return 'text-indigo-500 bg-indigo-50';
      case 'ESCALATED_TO_REVIEW':
      case 'ESCALATED':
      case 'RETRY_FAILED_ESCALATED':
        return 'text-rose-500 bg-rose-50';
      case 'RETRY_SCHEDULED':
      case 'PENDING':
      default:
        return 'text-amber-500 bg-amber-50';
    }
  };

  const formatActivityText = (act) => {
    const action = act.action ? act.action.replace(/_/g, ' ') : 'Retry';
    const result = act.result ? act.result.toUpperCase() : 'PENDING';

    if (result === 'RECOVERED' || result === 'SUCCESS') {
      return { title: 'Payment recovered', desc: act.paymentId };
    } else if (result === 'REMINDER_SENT') {
      return { title: 'Reminder sent', desc: act.paymentId };
    } else if (result.includes('ESCALATED')) {
      return { title: 'Escalated to review', desc: act.paymentId };
    } else if (result === 'RETRY_SCHEDULED') {
      return { title: 'Retry scheduled', desc: act.paymentId };
    } else {
      return { title: action, desc: act.paymentId };
    }
  };

  const formatRelativeTime = (isoString) => {
    try {
      const diffMs = new Date() - new Date(isoString);
      const diffMins = Math.floor(diffMs / 60000);
      if (diffMins < 1) return 'just now';
      if (diffMins === 1) return '1 min ago';
      if (diffMins < 60) return `${diffMins} mins ago`;
      const diffHours = Math.floor(diffMins / 60);
      if (diffHours === 1) return '1 hour ago';
      if (diffHours < 24) return `${diffHours} hours ago`;
      return new Date(isoString).toLocaleDateString();
    } catch (e) {
      return 'recently';
    }
  };

  // Limit to 4 recent events
  const previewList = activities.slice(0, 4);

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs flex flex-col h-[340px]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-brand-900 font-sans">
            AI Recovery Activity
          </h3>
          <p className="text-[10px] text-slate-400">Real-time recovery operations pipeline</p>
        </div>
        <Link 
          to="/recovery" 
          className="text-[10px] text-brand-600 hover:text-brand-700 font-semibold flex items-center transition-colors"
        >
          View all <ArrowRight className="w-3 h-3 ml-1" />
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pr-1">
        {loading ? (
          <div className="h-full flex items-center justify-center">
            <span className="text-xs text-slate-400 animate-pulse">Loading feed...</span>
          </div>
        ) : previewList.length === 0 ? (
          <div className="h-full flex items-center justify-center text-center">
            <p className="text-xs text-slate-400">No recovery activity yet.</p>
          </div>
        ) : (
          previewList.map((activity, i) => {
            const Icon = getIcon(activity.result);
            const iconColor = getIconColor(activity.result);
            const text = formatActivityText(activity);
            
            return (
              <div key={activity.id || i} className="flex items-start justify-between text-xs pb-3.5 border-b border-slate-50 last:border-0 last:pb-0">
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg ${iconColor} flex-shrink-0`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-brand-900">
                      {text.title}
                    </h4>
                    <div className="flex items-center space-x-2 text-[10px] text-slate-400 mt-0.5">
                      <span>{text.desc}</span>
                      <span>•</span>
                      <span>{formatRelativeTime(activity.timestamp)}</span>
                    </div>
                  </div>
                </div>
                <span className="font-bold text-brand-900 pr-1">
                  {formatCurrency(activity.amount)}
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default RecoveryActivity;
