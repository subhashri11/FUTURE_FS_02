import api from './api';

const getSummary = async () => {
  const { data } = await api.get('/dashboard/summary');
  return data;
};

const getAnalytics = async () => {
  const { data } = await api.get('/dashboard/analytics');
  return data;
};

export default { getSummary, getAnalytics };
