import api from './api';

export const getAnalyticsSummary = () => {
  return api.get('/analytics/summary?period=monthly');
};