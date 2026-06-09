import api from './api';

export const getDevices = () => {
  return api.get('/devices');
};

export const getTotalPower = () => {
  return api.get('/devices/total-power');
};

export const getInstallations = () => {
  return api.get('/technician/installations');
};