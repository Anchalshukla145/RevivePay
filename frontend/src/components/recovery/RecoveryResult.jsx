import React from 'react';
import { CheckCircle2, AlertTriangle, ArrowRight, CornerUpLeft } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import Button from '../common/Button';

const RecoveryResult = ({ result, onBackClick, onViewActivityClick }) => {
  if (!result) return null;

  const isSuccess = result.status === 'SUCCESS';
  const isEscalated = result.status === 'ESCALATED';

  return (
    <div className="bg-white p-6 border border-slate-100 rounded-2xl shadow-xs max-w-md mx-auto text-center space-y-6">
      {/* Icon Indicator */}
      <div className="flex justify-center">
        {isSuccess ? (
          <div className="p-4 bg-emerald-50 text-emerald-500 rounded-full">
            <CheckCircle2 className="w-10 h-10" />
          </div>
        ) : (
          <div className="p-4 bg-rose-50 text-rose-500 rounded-full">
            <AlertTriangle className="w-10 h-10" />
          </div>
        )}
      </div>

      {/* Main Info */}
      <div className="space-y-2">
        <h3 className={`text-base font-bold font-sans ${isSuccess ? 'text-emerald-700' : 'text-rose-700'}`}>
          {isSuccess ? 'Revenue Recovered' : isEscalated ? 'Escalated to Manual Review' : 'Recovery Unsuccessful'}
        </h3>
        
        {isSuccess ? (
          <div className="space-y-1">
            <p className="text-3xl font-extrabold text-brand-900 tracking-tight">
              {formatCurrency(result.amount)}
            </p>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              Payment <span className="font-semibold text-brand-900">{result.paymentId}</span> was successfully recovered via Mock Gateway retry.
            </p>
          </div>
        ) : (
          <div className="space-y-1">
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              {isEscalated 
                ? 'No money was moved. The safety policy flagged this transaction for manual merchant review.' 
                : 'No money was moved. The gateway retry failed, and the transaction has been escalated.'
              }
            </p>
          </div>
        )}
      </div>

      {/* Buttons */}
      <div className="flex flex-col gap-2 pt-2">
        {isSuccess && onViewActivityClick && (
          <Button
            variant="primary"
            onClick={onViewActivityClick}
            icon={ArrowRight}
            className="w-full font-semibold"
          >
            View Recovery Activity
          </Button>
        )}
        <Button
          variant="secondary"
          onClick={onBackClick}
          icon={CornerUpLeft}
          className="w-full font-semibold"
        >
          Back to Payments
        </Button>
      </div>
    </div>
  );
};

export default RecoveryResult;
