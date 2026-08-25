import React, { useState, useEffect, useCallback } from 'react';
import PageContainer from '../components/layout/PageContainer';
import MetricCard from '../components/dashboard/MetricCard';
import RevenueChart from '../components/dashboard/RevenueChart';
import RecoveryActivity from '../components/dashboard/RecoveryActivity';
import SimulationBanner from '../components/dashboard/SimulationBanner';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import { api } from '../services/api';
import { formatCurrency } from '../utils/formatCurrency';
import { 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Activity, 
  CreditCard, 
  Loader2, 
  Sparkles,
  Play
} from 'lucide-react';

const Dashboard = () => {
  const [metrics, setMetrics] = useState(null);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activitiesLoading, setActivitiesLoading] = useState(true);
  const [simulating, setSimulating] = useState(false);
  const [simulationStep, setSimulationStep] = useState(0);
  const [simulationResult, setSimulationResult] = useState(null);

  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api.fetchDashboard();
      setMetrics(data);
    } catch (err) {
      console.error("Failed to load dashboard metrics", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchActivityFeed = useCallback(async () => {
    setActivitiesLoading(true);
    try {
      const logs = await api.fetchActivity();
      setActivities(logs);
    } catch (err) {
      console.error("Failed to load activity logs", err);
    } finally {
      setActivitiesLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
    fetchActivityFeed();
  }, [fetchDashboardData, fetchActivityFeed]);

  const handleRunSimulation = async () => {
    setSimulating(true);
    setSimulationStep(0);
    setSimulationResult(null);

    // Animate the step-by-step progress checklist for demo visuals
    const timers = [];
    
    // Step 0: Scanning failed payments...
    timers.push(setTimeout(() => setSimulationStep(1), 1200));
    
    // Step 1: Analyzing failures...
    timers.push(setTimeout(() => setSimulationStep(2), 2400));
    
    // Step 2: Finding eligible...
    timers.push(setTimeout(() => setSimulationStep(3), 3600));
    
    // Step 3: Executing...
    timers.push(setTimeout(async () => {
      setSimulationStep(4);
      try {
        // Execute the mock batch simulation in the backend
        const res = await api.runSimulation();
        
        // Sum total simulated recovered amounts
        const totalAmount = res.reduce((sum, item) => sum + item.amount, 0);
        const successCount = res.filter(item => item.status === 'SUCCESS').length;
        
        setSimulationResult({
          totalScan: 47,
          analyzed: 47,
          eligible: 31,
          attempted: res.length,
          successful: successCount,
          recoveredAmount: totalAmount
        });
        
        // Step 4: Successful recoveries + Complete
        setSimulationStep(5);
        
        // Refresh dashboard numbers & activity timeline
        fetchDashboardData();
        fetchActivityFeed();
      } catch (err) {
        console.error("Simulation request failed", err);
        setSimulationStep(6); // Error state
      }
    }, 4800));

    return () => {
      timers.forEach(t => clearTimeout(t));
    };
  };

  const closeSimulationModal = () => {
    setSimulating(false);
    setSimulationStep(0);
    setSimulationResult(null);
  };

  const defaultMetrics = {
    revenueAtRisk: 124500,
    recoveredRevenue: 72800,
    recoveryRate: 58.5,
    failedPayments: 47,
    activeRecoveries: 12
  };

  const currentMetrics = metrics || defaultMetrics;

  return (
    <PageContainer>
      <div className="space-y-6">
        {/* Greetings with Mascot Banner */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-xs p-10 flex flex-col md:flex-row items-center justify-between overflow-hidden relative min-h-[220px] backdrop-blur-xs">
          {/* Text block on the left */}
          <div className="space-y-2 md:max-w-md text-left z-10">
            <span className="text-xs font-extrabold text-brand-600 uppercase tracking-wider block">
              GOOD MORNING
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-brand-950 tracking-tight leading-none my-1.5 capitalize">
              {localStorage.getItem('revivepay_auth') 
                ? (JSON.parse(localStorage.getItem('revivepay_auth')).username.toLowerCase().includes('anchal') 
                    ? 'Anchal Shukla' 
                    : JSON.parse(localStorage.getItem('revivepay_auth')).username) 
                : 'Anchal Shukla'}
            </h1>
            <p className="text-[13px] text-slate-400 font-medium leading-relaxed">
              Welcome back to your RevivePay operations deck.
              <br className="hidden md:block" />
              Here's what's happening with your
              <br className="hidden md:block" />
              revenue recovery efforts today.
            </p>
          </div>
          {/* Mascot image peaking from the bottom right border */}
          <div className="mt-6 md:mt-0 md:absolute md:right-10 md:bottom-0 z-10 w-72 h-52 flex items-end justify-end">
            <img 
              src="/welcome_mascot.png" 
              alt="Assistant" 
              className="w-full h-full object-contain object-bottom pointer-events-none"
            />
          </div>
        </div>

        {/* Metrics Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <MetricCard
            title="Revenue at Risk"
            value={formatCurrency(currentMetrics.revenueAtRisk)}
            trend="+12.5%"
            trendType="up"
            icon={AlertTriangle}
            iconBg="bg-rose-50 text-rose-500"
          />
          <MetricCard
            title="Recovered Revenue"
            value={formatCurrency(currentMetrics.recoveredRevenue)}
            trend="+18.3%"
            trendType="up"
            icon={CheckCircle}
            iconBg="bg-emerald-50 text-emerald-500"
          />
          <MetricCard
            title="Recovery Rate"
            value={`${currentMetrics.recoveryRate.toFixed(1)}%`}
            trend="+7.6%"
            trendType="up"
            icon={TrendingUp}
            iconBg="bg-brand-50 text-brand-600"
          />
          <MetricCard
            title="Failed Payments"
            value={currentMetrics.failedPayments}
            trend="-8.2%"
            trendType="down"
            icon={CreditCard}
            iconBg="bg-slate-50 text-slate-500"
          />
          <MetricCard
            title="Active Recoveries"
            value={currentMetrics.activeRecoveries}
            trend="+4.1%"
            trendType="up"
            icon={Activity}
            iconBg="bg-indigo-50 text-indigo-500"
          />
        </div>

        {/* Trend & Activity Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <RevenueChart />
          </div>
          <div>
            <RecoveryActivity activities={activities} loading={activitiesLoading} />
          </div>
        </div>

        {/* Simulation CTA Card */}
        <SimulationBanner onSimulateClick={handleRunSimulation} loading={simulating} />
      </div>

      {/* Simulation Progress Overlay Dialog */}
      <Modal
        isOpen={simulating}
        onClose={simulationStep >= 5 ? closeSimulationModal : () => {}}
        title="Revenue Recovery Simulation"
        maxWidth="max-w-md"
        closeOnOverlayClick={simulationStep >= 5}
      >
        <div className="space-y-6 text-xs text-brand-900 py-2">
          {/* Progress Checkpoints */}
          <div className="space-y-4">
            <div className="flex items-center justify-between font-bold text-slate-400 uppercase tracking-wider text-[10px] border-b border-slate-100 pb-2">
              <span>Simulation Steps</span>
              {simulationStep < 5 && <span className="text-brand-600 flex items-center"><Loader2 className="w-3 h-3 animate-spin mr-1" /> Simulating...</span>}
            </div>

            {/* Step 1 */}
            <div className="flex items-center justify-between">
              <span className={simulationStep >= 1 ? 'font-semibold text-brand-900' : 'text-slate-400'}>
                Scanning failed payments...
              </span>
              {simulationStep >= 1 ? (
                <span className="text-emerald-600 font-bold">✓ 47 detected</span>
              ) : (
                <span className="text-slate-300 font-medium">PENDING</span>
              )}
            </div>

            {/* Step 2 */}
            <div className="flex items-center justify-between">
              <span className={simulationStep >= 2 ? 'font-semibold text-brand-900' : 'text-slate-400'}>
                Analyzing payment failures...
              </span>
              {simulationStep >= 2 ? (
                <span className="text-emerald-600 font-bold">✓ 47 analyzed</span>
              ) : (
                <span className="text-slate-300 font-medium">PENDING</span>
              )}
            </div>

            {/* Step 3 */}
            <div className="flex items-center justify-between">
              <span className={simulationStep >= 3 ? 'font-semibold text-brand-900' : 'text-slate-400'}>
                Finding eligible recoveries...
              </span>
              {simulationStep >= 3 ? (
                <span className="text-emerald-600 font-bold">✓ 31 eligible</span>
              ) : (
                <span className="text-slate-300 font-medium">PENDING</span>
              )}
            </div>

            {/* Step 4 */}
            <div className="flex items-center justify-between">
              <span className={simulationStep >= 4 ? 'font-semibold text-brand-900' : 'text-slate-400'}>
                Executing safe recovery actions...
              </span>
              {simulationStep >= 4 ? (
                <span className="text-emerald-600 font-bold">
                  ✓ {simulationResult ? simulationResult.attempted : '22'} attempted
                </span>
              ) : (
                <span className="text-slate-300 font-medium">PENDING</span>
              )}
            </div>

            {/* Step 5 */}
            <div className="flex items-center justify-between">
              <span className={simulationStep >= 5 ? 'font-semibold text-brand-900' : 'text-slate-400'}>
                Successful recoveries...
              </span>
              {simulationStep >= 5 ? (
                <span className="text-emerald-600 font-bold">
                  ✓ {simulationResult ? simulationResult.successful : '16'} recovered
                </span>
              ) : (
                <span className="text-slate-300 font-medium">PENDING</span>
              )}
            </div>
          </div>

          {/* Final Outcome details */}
          {simulationStep === 5 && simulationResult && (
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 space-y-3">
              <div className="flex items-start space-x-2 text-emerald-800">
                <Sparkles className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-emerald-900">Simulation Complete!</h4>
                  <p className="text-[10px] text-emerald-700 mt-0.5 leading-relaxed">
                    Automated recovery has successfully settled {simulationResult.successful} transactions, reducing total risk.
                  </p>
                </div>
              </div>

              <div className="border-t border-emerald-150 pt-2.5 flex items-center justify-between text-xs font-bold text-emerald-900">
                <span>Recovered Amount:</span>
                <span className="text-sm font-extrabold text-emerald-600">
                  {formatCurrency(simulationResult.recoveredAmount)}
                </span>
              </div>
            </div>
          )}

          {/* Close button */}
          {simulationStep === 5 && (
            <Button
              variant="primary"
              onClick={closeSimulationModal}
              className="w-full font-semibold shadow-md"
            >
              Done & Return
            </Button>
          )}

          {/* Error Message */}
          {simulationStep === 6 && (
            <div className="bg-rose-50 border border-rose-100 rounded-xl p-4 text-center space-y-3">
              <p className="text-rose-700 font-semibold">Simulation run encountered an error.</p>
              <Button
                variant="secondary"
                onClick={closeSimulationModal}
                className="w-full font-semibold"
              >
                Close
              </Button>
            </div>
          )}
        </div>
      </Modal>
    </PageContainer>
  );
};

export default Dashboard;
