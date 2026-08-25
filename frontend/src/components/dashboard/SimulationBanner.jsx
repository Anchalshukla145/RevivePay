import React from 'react';
import { Play, Sparkles } from 'lucide-react';
import Button from '../common/Button';

const SimulationBanner = ({ onSimulateClick, loading = false }) => {
  return (
    <div className="bg-gradient-to-r from-brand-50 to-indigo-50 border border-brand-100/50 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between shadow-xs">
      <div className="flex items-start space-x-3 mb-4 sm:mb-0">
        <div className="p-3 bg-brand-100/80 rounded-xl text-brand-600 flex-shrink-0 mt-0.5">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-brand-900 font-sans flex items-center">
            Run Recovery Simulation
          </h3>
          <p className="text-xs text-slate-500 mt-1 max-w-xl">
            Simulate the complete recovery process on all pending failed payments in the system. 
            RevivePay's AI will scan, analyze, apply validation policies, and execute mock retries.
          </p>
        </div>
      </div>

      <Button
        variant="primary"
        size="md"
        onClick={onSimulateClick}
        disabled={loading}
        icon={Play}
        className="w-full sm:w-auto bg-brand-600 hover:bg-brand-700 font-semibold"
      >
        {loading ? 'Running...' : 'Run Simulation'}
      </Button>
    </div>
  );
};

export default SimulationBanner;
