import { useMutation, useQuery } from '@tanstack/react-query';
import { message } from 'antd';
import axiosClient from '../api/axiosClient';

export const useGetMe = () => useQuery({
  queryKey: ['user-me'],
  queryFn: async () => (await axiosClient.get('/user/info/me')).data,
  enabled: !!localStorage.getItem('access_token'),
});

export const useChangePassword = () => useMutation({
  mutationFn: async (data) => (await axiosClient.post('/user/change-password', data)).data,
  onSuccess: () => message.success('Đổi mật khẩu thành công!'),
  onError: (err) => message.error(err?.response?.data?.message ?? 'Đổi mật khẩu thất bại!'),
});

export const useLogout = () => useMutation({
  mutationFn: async () => (await axiosClient.get('/user/logout')).data,
});
