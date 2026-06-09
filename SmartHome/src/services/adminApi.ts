import api from './api';

export const getSystemStatistics = () => {
  return api.get('/admin/statistics');
};

export const getRoleDistribution = () => {
  return api.get('/admin/role-distribution');
};

export const getAllUsers = () => {
  return api.get('/admin/users');
};

export const deleteUser = (userId: number) => {
  return api.delete(`/admin/users/${userId}`);
};

export const updateUserRole = (
  userId: number,
  role: string
) => {
  return api.put(
    `/admin/users/${userId}/roles`,
    {
      roles: [role]
    }
  );
};