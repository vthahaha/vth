import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import axiosClient from '../api/axiosClient';

export const fmtDate = (d) => d ? new Date(d).toLocaleDateString('vi-VN') : '';

export const mkQuery = (key, url) => (page = 1, limit = 10) =>
  useQuery({
    queryKey: [key, page, limit],
    queryFn: async () => (await axiosClient.get(`${url}?page=${page}&limit=${limit}`)).data,
    enabled: !!localStorage.getItem('access_token'),
  });

export const mkMutation = (method, urlFn, key, successMsg, errorMsg) => () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (arg) => (await axiosClient[method](urlFn(arg), method !== 'delete' ? arg : undefined)).data,
    onSuccess: () => { qc.invalidateQueries({ queryKey: [key] }); message.success(successMsg); },
    onError: () => message.error(errorMsg),
  });
};

export const useGetMe = () => useQuery({
  queryKey: ['user-me'],
  queryFn: async () => (await axiosClient.get('/user/info/me')).data,
  enabled: !!localStorage.getItem('access_token'),
});
