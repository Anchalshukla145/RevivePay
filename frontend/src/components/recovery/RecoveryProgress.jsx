import React, { useEffect, useState } from 'react';
import { Loader2, CheckCircle2, Circle } from 'lucide-react';

const RecoveryProgress = ({ currentStep, onComplete }) => {
  const steps = [
    { label: 'Analyzing payment', detail: 'Reading transaction payload and gateway headers' },
    { label: 'Checking customer history', detail: 'Parsing payment frequencies and success weights' },
    { label: 'Selecting recovery strategy', detail: 'Formulating action vectors using Mock AI' },
    { label: 'Running safety policy', detail: 'Deterministic rules check & limits enforcement' },
    { label: 'Calling payment service', detail: 'Executing secure transaction retry on Mock Gateway' }
  ];

  return (
    <div className="bg-white p-6 border border-slate-100 rounded-2xl shadow-xs max-w-md mx-auto space-y-6">
      <div className="text-center space-y-1">
        <h3 className="text-sm font-bold text-brand-900 font-sans">
          Automated Revenue Recovery Flow
        </h3>
        <p className="text-[10px] text-slate-400">Executing structured recovery playbook...</p>
      </div>

      <div className="space-y-4">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isActive = index === currentStep;
          const isPending = index > currentStep;

          return (
            <div key={index} className="flex items-start space-x-3.5 text-xs transition-opacity duration-300">
              {/* Icon indicator */}
              <div className="flex-shrink-0 mt-0.5">
                {isCompleted ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-50" />
                ) : isActive ? (
                  <Loader2 className="w-5 h-5 text-brand-500 animate-spin" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-300" />
                )}
              </div>

              {/* Step info */}
              <div className="space-y-0.5">
                <h4 className={`font-semibold transition-colors ${
                  isCompleted ? 'text-brand-900' : isActive ? 'text-brand-600' : 'text-slate-400'
                }`}>
                  {step.label}
                </h4>
                <p className={`text-[10px] transition-colors leading-relaxed ${
                  isActive ? 'text-slate-500' : 'text-slate-400'
                }`}>
                  {step.detail}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecoveryProgress;
