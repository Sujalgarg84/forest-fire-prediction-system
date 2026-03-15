import api from './api';

export const analyticsService = {
  getSummary: async () => {
    const response = await api.get('/analytics/summary');
    return response.data;
  }
};

export const predictionService = {
  predictRisk: async (data) => {
    const response = await api.post('/prediction/predict', data);
    return response.data;
  }
};

export const alertService = {
  getRecentAlerts: async () => {
    const response = await api.get('/alerts');
    return response.data;
  }
};
