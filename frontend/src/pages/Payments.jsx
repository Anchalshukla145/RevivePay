import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PageContainer from '../components/layout/PageContainer';
import PaymentTable from '../components/payments/PaymentTable';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import LoadingState from '../components/common/LoadingState';
import AIAnalysisCard from '../components/recovery/AIAnalysisCard';
import RecoveryProgress from '../components/recovery/RecoveryProgress';
import RecoveryResult from '../components/recovery/RecoveryResult';
import { usePayments } from '../hooks/usePayments';
import { useRecovery } from '../hooks/useRecovery';
import { formatCurrency } from '../utils/formatCurrency';
import { getStatusConfig } from '../utils/statusUtils';
import { 
  User, 
  Mail, 
  Calendar, 
  Activity, 
  AlertCircle, 
  TrendingUp, 
  Sparkles,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';

const Payments = () => {
  const navigate = useNavigate();
  const { payments, loading, error, refreshPayments } = usePayments();
  const { 
    analyzing, 
    executing, 
    analysis, 
    result, 
    error: recoveryError, 
    analyze, 
    execute, 
    resetState 
  } = useRecovery();

  const [selectedPayment, setSelectedPayment] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // States to animate the recovery wizard flow
  const [runFlow, setRunFlow] = useState(false);
  const [currentProgressStep, setCurrentProgressStep] = useState(0);

  const handleRowClick = async (payment) => {
    setSelectedPayment(payment);
    setIsModalOpen(true);
    setDetailsLoading(true);
    setRunFlow(false);
    resetState();
    
    try {
      // 1. Fetch complete payment and customer details
      const response = await fetch(`http://localhost:8080/api/payments/${payment.id}`);
      if (response.ok) {
        const data = await response.json();
        setSelectedCustomer(data.customer);
      }
      
      // 2. Fetch AI analysis report
      await analyze(payment.id);
    } catch (err) {
      console.error("Failed to load payment details or run AI analysis", err);
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPayment(null);
    setSelectedCustomer(null);
    setRunFlow(false);
    resetState();
    // Refresh the table list in background
    refreshPayments();
  };

  const handleTriggerRecovery = async () => {
    if (!selectedPayment) return;
    setRunFlow(true);
    setCurrentProgressStep(0);

    // Animate UI progress steps
    const stepInterval = setInterval(() => {
      setCurrentProgressStep((prev) => {
        if (prev < 4) {
          return prev + 1;
        } else {
          clearInterval(stepInterval);
          return prev;
        }
      });
    }, 700);

    try {
      // Dispatch API request to Spring Boot backend
      const recoveryResult = await execute(selectedPayment.id);
      
      // Wait for progress animation to finish calling mock payment API
      setTimeout(() => {
        clearInterval(stepInterval);
        setCurrentProgressStep(5); // Show result panel
      }, 3500);

    } catch (err) {
      console.error("Recovery execution failed", err);
      clearInterval(stepInterval);
      setRunFlow(false); // Reset to allow retry
    }
  };

  const handleNavigateToActivity = () => {
    setIsModalOpen(false);
    navigate('/recovery');
  };

  const isFailed = selectedPayment && (selectedPayment.status === 'FAILED' || selectedPayment.status === 'RECOVERY_PENDING');

  return (
    <PageContainer>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-xl font-extrabold text-brand-900 font-sans tracking-tight">
            Failed Payments Manager
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Monitor and resolve failed client checkouts with AI recommendations and policy controls.
          </p>
        </div>

        {/* Payments Table list */}
        {loading ? (
          <div className="bg-white rounded-2xl border border-slate-100 p-12 shadow-xs">
            <LoadingState message="Fetching payments database..." />
          </div>
        ) : error ? (
          <div className="bg-rose-50 border border-rose-100 text-rose-700 p-6 rounded-2xl text-xs space-y-2 max-w-lg">
            <p className="font-semibold flex items-center">
              <AlertCircle className="w-4 h-4 mr-2 flex-shrink-0" />
              Connection Error: Backend server is unavailable.
            </p>
            <p className="text-[11px] leading-relaxed text-rose-600">
              Please verify your Spring Boot backend service is running locally on port 8080.
            </p>
            <Button variant="secondary" size="sm" onClick={refreshPayments} icon={RefreshCw} className="mt-2 text-rose-800 font-semibold border-rose-200 hover:bg-rose-100/50">
              Retry Connection
            </Button>
          </div>
        ) : (
          <PaymentTable payments={payments} onActionClick={handleRowClick} />
        )}
      </div>

      {/* Slide-over details & recovery wizard modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={runFlow ? "Recovering Revenue" : selectedPayment ? `Payment Details: ${selectedPayment.id}` : "Payment Details"}
        maxWidth={runFlow ? "max-w-md" : "max-w-4xl"}
        closeOnOverlayClick={!runFlow}
      >
        {detailsLoading ? (
          <div className="py-10">
            <LoadingState message="Running AI diagnostic analysis..." />
          </div>
        ) : selectedPayment ? (
          <div>
            {!runFlow ? (
              /* View/Analyze Mode */
              <div className="space-y-6 text-xs text-brand-900">
                
                {/* Upper block: transaction amount and status */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl gap-3">
                  <div className="space-y-1">
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Transaction Amount</p>
                    <p className="text-2xl font-extrabold text-brand-900 tracking-tight">
                      {formatCurrency(selectedPayment.amount)}
                    </p>
                  </div>
                  <div className="space-y-1 sm:text-right">
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider sm:block hidden">Current Status</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="bg-slate-200/80 px-2 py-0.5 rounded text-[10px] font-mono tracking-tight font-bold text-slate-600">
                        {selectedPayment.failureReason ? selectedPayment.failureReason.replace(/_/g, ' ') : 'N/A'}
                      </span>
                      {selectedPayment.status && (
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getStatusConfig(selectedPayment.status).bg}`}>
                          {getStatusConfig(selectedPayment.status).label}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Grid layout: Customer details & Payment history */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left Column: Customer Identity card */}
                  <div className="bg-white border border-slate-100 rounded-2xl p-5 space-y-4">
                    <h4 className="font-bold text-brand-900 border-b border-slate-50 pb-2">
                      Customer Profile
                    </h4>
                    
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-slate-50 text-slate-500 rounded-lg">
                          <User className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Name</p>
                          <p className="font-semibold text-brand-900">{selectedPayment.customerName}</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-slate-50 text-slate-500 rounded-lg">
                          <Mail className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Email Address</p>
                          <p className="font-semibold text-brand-900">{selectedCustomer ? selectedCustomer.email : 'n/a'}</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-slate-50 text-slate-500 rounded-lg">
                          <Calendar className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Customer Since</p>
                          <p className="font-semibold text-brand-900">{selectedCustomer ? `${selectedCustomer.customerSince} ago` : 'n/a'}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Customer Payment history */}
                  <div className="bg-white border border-slate-100 rounded-2xl p-5 space-y-4">
                    <h4 className="font-bold text-brand-900 border-b border-slate-50 pb-2">
                      Merchant Account History
                    </h4>
                    
                    {selectedCustomer ? (
                      <div className="grid grid-cols-2 gap-4 h-full">
                        <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100 space-y-1">
                          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Successful Charges</p>
                          <p className="text-lg font-bold text-emerald-600">✓ {selectedCustomer.successfulPayments}</p>
                        </div>
                        <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100 space-y-1">
                          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Failed Charges</p>
                          <p className="text-lg font-bold text-rose-500">⚠ {selectedCustomer.failedPayments}</p>
                        </div>
                        <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100 col-span-2 space-y-1">
                          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Average Ticket Size</p>
                          <p className="text-sm font-extrabold text-brand-900">
                            {formatCurrency(selectedCustomer.averagePaymentAmount)}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center h-28 text-slate-400">
                        No history logs.
                      </div>
                    )}
                  </div>
                </div>

                {/* AI Analysis Cards */}
                {analysis && <AIAnalysisCard analysis={analysis} />}

                {/* Actions banner */}
                <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-100">
                  <Button variant="secondary" onClick={handleCloseModal} className="font-semibold">
                    Close Details
                  </Button>
                  
                  {isFailed && (
                    <Button 
                      variant="primary" 
                      onClick={handleTriggerRecovery}
                      icon={Sparkles}
                      className="font-semibold shadow-md shadow-brand-500/15"
                    >
                      Recover Revenue
                    </Button>
                  )}
                </div>
              </div>
            ) : (
              /* Run Progress Wizard Mode */
              <div className="py-4">
                {currentProgressStep < 5 ? (
                  <RecoveryProgress currentStep={currentProgressStep} />
                ) : (
                  <RecoveryResult 
                    result={result} 
                    onBackClick={handleCloseModal}
                    onViewActivityClick={handleNavigateToActivity}
                  />
                )}
              </div>
            )}
          </div>
        ) : null}
      </Modal>
    </PageContainer>
  );
};

export default Payments;
