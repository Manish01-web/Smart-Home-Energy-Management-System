import api from './api';

export const getDevices = () => {
  return api.get('/devices');
};

export const toggleDevice = (deviceId: number) => {
  return api.patch(`/devices/${deviceId}/toggle`);
};

export const createDevice = (data: any) => {
  return api.post('/devices', data);
};

export const deleteDevice = (deviceId: number) => {
  return api.delete(`/devices/${deviceId}`);
};