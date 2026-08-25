import React from 'react';
import { formatCurrency } from '../../utils/formatCurrency';
import { getRiskConfig } from '../../utils/statusUtils';
import PaymentStatusBadge from './PaymentStatusBadge';
import Badge from '../common/Badge';
import Button from '../common/Button';

const PaymentRow = ({ payment, onActionClick }) => {
  const riskConfig = getRiskConfig(payment.riskLevel);
  const isFailed = payment.status === 'FAILED' || payment.status === 'RECOVERY_PENDING';

  return (
    <tr className="hover:bg-slate-50/50 transition-colors border-b border-slate-100 last:border-b-0 text-xs">
      <td className="px-6 py-4.5 font-mono font-semibold text-slate-500">
        {payment.id}
      </td>
      <td className="px-6 py-4.5 font-semibold text-brand-900">
        {payment.customerName}
      </td>
      <td className="px-6 py-4.5 font-bold text-brand-900">
        {formatCurrency(payment.amount)}
      </td>
      <td className="px-6 py-4.5 text-slate-500">
        <span className="bg-slate-50 border border-slate-150 px-2 py-0.5 rounded text-[10px] font-mono tracking-tight text-slate-600">
          {payment.failureReason ? payment.failureReason.replace(/_/g, ' ') : 'UNKNOWN'}
        </span>
      </td>
      <td className="px-6 py-4.5">
        <Badge className={riskConfig.bg}>
          {riskConfig.label}
        </Badge>
      </td>
      <td className="px-6 py-4.5">
        <PaymentStatusBadge status={payment.status} />
      </td>
      <td className="px-6 py-4.5 text-right">
        <Button
          variant={isFailed ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => onActionClick(payment)}
          className="font-semibold shadow-xs"
        >
          {isFailed ? 'Analyze' : 'View'}
        </Button>
      </td>
    </tr>
  );
};

export default PaymentRow;
