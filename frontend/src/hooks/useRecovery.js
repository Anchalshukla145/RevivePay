import { useState, useCallback } from 'react';
import { api } from '../services/api';

export const useRecovery = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [executing, setExecuting] = useState(false);
  const [simulating, setSimulating] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const analyze = useCallback(async (paymentId) => {
    setAnalyzing(true);
    setError(null);
    setAnalysis(null);
    setResult(null);
    try {
      const data = await api.analyzePayment(paymentId);
      setAnalysis(data);
      return data;
    } catch (err) {
      setError(err.message || 'Failed to analyze payment.');
      throw err;
    } finally {
      setAnalyzing(false);
    }
  }, []);

  const execute = useCallback(async (paymentId) => {
    setExecuting(true);
    setError(null);
    setResult(null);
    try {
      const data = await api.executeRecovery(paymentId);
      setResult(data);
      return data;
    } catch (err) {
      setError(err.message || 'Failed to execute recovery transaction.');
      throw err;
    } finally {
      setExecuting(false);
    }
  }, []);

  const simulate = useCallback(async () => {
    setSimulating(true);
    setError(null);
    try {
      const data = await api.runSimulation();
      return data;
    } catch (err) {
      setError(err.message || 'Failed to execute recovery simulation.');
      throw err;
    } finally {
      setSimulating(false);
    }
  }, []);

  const resetState = useCallback(() => {
    setAnalysis(null);
    setResult(null);
    setError(null);
  }, []);

  return {
    analyzing,
    executing,
    simulating,
    analysis,
    result,
    error,
    analyze,
    execute,
    simulate,
    resetState
  };
};
