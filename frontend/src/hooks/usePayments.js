import { useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';

export const usePayments = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPayments = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.fetchPayments();
      // Sort payments numerically/chronologically
      const sorted = [...data].sort((a, b) => a.id.localeCompare(b.id));
      setPayments(sorted);
    } catch (err) {
      setError(err.message || 'Failed to retrieve payments.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPayments();
  }, [fetchPayments]);

  return { payments, loading, error, refreshPayments: fetchPayments };
};
