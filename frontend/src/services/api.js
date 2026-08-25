const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

const handleResponse = async (response) => {
  if (!response.ok) {
    let errorMessage = 'Failed to process request';
    try {
      const errorBody = await response.json();
      errorMessage = errorBody.message || errorMessage;
    } catch (e) {
      // Ignore if body is not JSON
    }
    throw new Error(errorMessage);
  }
  return response.json();
};

export const api = {
  fetchDashboard: async () => {
    const res = await fetch(`${BASE_URL}/dashboard`);
    return handleResponse(res);
  },
  fetchPayments: async () => {
    const res = await fetch(`${BASE_URL}/payments`);
    return handleResponse(res);
  },
  fetchPaymentDetails: async (paymentId) => {
    const res = await fetch(`${BASE_URL}/payments/${paymentId}`);
    return handleResponse(res);
  },
  analyzePayment: async (paymentId) => {
    const res = await fetch(`${BASE_URL}/recovery/analyze/${paymentId}`, {
      method: 'POST'
    });
    return handleResponse(res);
  },
  executeRecovery: async (paymentId) => {
    const res = await fetch(`${BASE_URL}/recovery/execute/${paymentId}`, {
      method: 'POST'
    });
    return handleResponse(res);
  },
  fetchActivity: async () => {
    const res = await fetch(`${BASE_URL}/recovery/activity`);
    return handleResponse(res);
  },
  runSimulation: async () => {
    const res = await fetch(`${BASE_URL}/recovery/simulate`, {
      method: 'POST'
    });
    return handleResponse(res);
  },
  fetchSettings: async () => {
    const res = await fetch(`${BASE_URL}/settings`);
    return handleResponse(res);
  },
  updateSettings: async (data) => {
    const res = await fetch(`${BASE_URL}/settings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });
    return handleResponse(res);
  }
};
