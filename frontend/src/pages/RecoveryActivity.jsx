import React, { useState, useEffect, useCallback } from 'react';
import PageContainer from '../components/layout/PageContainer';
import LoadingState from '../components/common/LoadingState';
import Badge from '../components/common/Badge';
import { api } from '../services/api';
import { formatCurrency } from '../utils/formatCurrency';
import { 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  Mail, 
  RefreshCw,
  Search,
  Filter
} from 'lucide-react';

const RecoveryActivityPage = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchLogs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const logs = await api.fetchActivity();
      setActivities(logs);
    } catch (err) {
      setError(err.message || 'Failed to fetch recovery activity trail.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  const getStatusBadgeProps = (result) => {
    if (!result) return { label: 'PENDING', bg: 'bg-amber-50 border-amber-200 text-amber-700', icon: Clock };
    
    switch (result.toUpperCase()) {
      case 'RECOVERED':
      case 'SUCCESS':
        return { label: 'Recovered', bg: 'bg-emerald-50 border-emerald-200 text-emerald-700', icon: CheckCircle };
      case 'REMINDER_SENT':
      case 'SEND_PAYMENT_REMINDER':
        return { label: 'Reminder Sent', bg: 'bg-indigo-50 border-indigo-200 text-indigo-700', icon: Mail };
      case 'ESCALATED_TO_REVIEW':
      case 'ESCALATED':
        return { label: 'Escalated', bg: 'bg-rose-50 border-rose-200 text-rose-700', icon: AlertTriangle };
      case 'RETRY_FAILED_ESCALATED':
        return { label: 'Retry Failed', bg: 'bg-rose-50 border-rose-200 text-rose-700', icon: AlertTriangle };
      case 'RETRY_SCHEDULED':
      case 'PENDING':
      default:
        return { label: 'Retry Scheduled', bg: 'bg-amber-50 border-amber-200 text-amber-700', icon: Clock };
    }
  };

  const getActionLabel = (act) => {
    if (!act) return 'Retry';
    return act.replace(/_/g, ' ');
  };

  const formatTime = (isoString) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
    } catch (e) {
      return isoString;
    }
  };

  const filteredActivities = activities.filter((act) => {
    const term = searchTerm.toLowerCase();
    return (
      act.paymentId.toLowerCase().includes(term) ||
      act.customerName.toLowerCase().includes(term) ||
      (act.result && act.result.toLowerCase().includes(term))
    );
  });

  return (
    <PageContainer>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-extrabold text-brand-900 font-sans tracking-tight">
              Recovery Activity & Audit Trail
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Chronological log of all AI automated recovery transactions and policies validations.
            </p>
          </div>
          <button 
            onClick={fetchLogs} 
            disabled={loading}
            className="flex items-center text-xs text-brand-600 hover:text-brand-700 font-semibold transition-colors bg-white border border-slate-200 px-3.5 py-2 rounded-xl shadow-xs self-start"
          >
            <RefreshCw className={`w-3.5 h-3.5 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh Logs
          </button>
        </div>

        {/* Filter controls */}
        <div className="flex items-center space-x-3 max-w-md">
          <div className="relative flex-grow">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search audit trail by Payment ID or Customer name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-xs pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all font-sans"
            />
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="bg-white rounded-2xl border border-slate-100 p-12 shadow-xs">
            <LoadingState message="Fetching system activity trail logs..." />
          </div>
        ) : error ? (
          <div className="bg-rose-50 border border-rose-100 text-rose-700 p-6 rounded-2xl text-xs">
            <p className="font-semibold flex items-center">
              <AlertTriangle className="w-4 h-4 mr-2" />
              Failed to load activity logs.
            </p>
            <button onClick={fetchLogs} className="mt-2 text-brand-600 font-semibold underline">
              Try again
            </button>
          </div>
        ) : filteredActivities.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-100 p-12 shadow-xs text-center text-slate-400 text-xs">
            No activity matches your filters.
          </div>
        ) : (
          /* Timeline list container */
          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs relative">
            <div className="absolute left-[33px] top-8 bottom-8 w-0.5 bg-slate-100" />
            
            <div className="space-y-6">
              {filteredActivities.map((act) => {
                const badge = getStatusBadgeProps(act.result);
                const Icon = badge.icon;

                return (
                  <div key={act.id} className="relative flex items-start space-x-4 pl-8 group">
                    
                    {/* Timeline Node Icon wrapper */}
                    <div className="absolute left-[13px] top-1 z-10 w-4 h-4 rounded-full border-2 border-white bg-slate-200 group-hover:bg-brand-500 transition-colors flex items-center justify-center shadow-xs">
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    </div>

                    <div className="flex-grow grid grid-cols-1 md:grid-cols-4 items-start gap-4 pb-6 border-b border-slate-50 last:border-0 last:pb-0">
                      {/* Left: Time and Payment ID */}
                      <div className="text-xs space-y-1">
                        <span className="font-mono font-semibold text-slate-500 block">
                          {act.paymentId}
                        </span>
                        <span className="text-[10px] text-slate-400 block font-medium">
                          {formatTime(act.timestamp)}
                        </span>
                      </div>

                      {/* Middle: Action details */}
                      <div className="text-xs space-y-0.5 md:col-span-2">
                        <h4 className="font-semibold text-brand-900 uppercase tracking-tight text-[11px]">
                          {getActionLabel(act.action)}
                        </h4>
                        <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                          Triggered recovery for customer <span className="font-semibold text-brand-950">{act.customerName}</span>. 
                          Validation parameters resolved successfully.
                        </p>
                      </div>

                      {/* Right: Badge and settled amount */}
                      <div className="flex items-start md:items-end justify-between md:flex-col gap-2">
                        <Badge className={`${badge.bg} text-[10px] py-0.5`}>
                          <Icon className="w-3 h-3 mr-1" />
                          {badge.label}
                        </Badge>
                        <span className="font-extrabold text-brand-900 text-sm">
                          {formatCurrency(act.amount)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </PageContainer>
  );
};

export default RecoveryActivityPage;
