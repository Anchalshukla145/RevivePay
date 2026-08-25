import React, { useState } from 'react';
import PaymentRow from './PaymentRow';
import EmptyState from '../common/EmptyState';
import { Search } from 'lucide-react';

const PaymentTable = ({ payments = [], onActionClick }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPayments = payments.filter((payment) => {
    const term = searchTerm.toLowerCase();
    return (
      payment.id.toLowerCase().includes(term) ||
      payment.customerName.toLowerCase().includes(term) ||
      (payment.failureReason && payment.failureReason.toLowerCase().includes(term))
    );
  });

  return (
    <div className="space-y-4">
      {/* Search Filter Header */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-grow max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by Payment ID, Customer name or Failure reason..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-xs pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all font-sans"
          />
        </div>
        <div className="text-xs text-slate-400 font-medium sm:text-right flex items-center justify-start sm:justify-end gap-1.5 px-1.5">
          Showing <span className="font-semibold text-brand-900">{filteredPayments.length}</span> of {payments.length} payments
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider font-sans">
                <th className="px-6 py-4">Payment ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Failure Reason</th>
                <th className="px-6 py-4">Risk Level</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-12">
                    <EmptyState
                      title="No transactions match search criteria"
                      description="Try adjusting your search terms or filter configurations."
                    />
                  </td>
                </tr>
              ) : (
                filteredPayments.map((payment) => (
                  <PaymentRow
                    key={payment.id}
                    payment={payment}
                    onActionClick={onActionClick}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PaymentTable;
