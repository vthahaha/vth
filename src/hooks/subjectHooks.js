import { useQuery } from '@tanstack/react-query';
import axiosClient from '../api/axiosClient';
import { mkQuery, mkMutation } from './adminHooks';

export const useGetSubjects    = mkQuery('subjects', '/subject/pageable');

export const useGetAllSubjects = () => useQuery({
  queryKey: ['subjects-all'],
  queryFn: async () => (await axiosClient.get('/subject/pageable?page=1&limit=100')).data,
  enabled: !!localStorage.getItem('access_token'),
});

export const useAddSubject    = mkMutation('post',   () => '/subject',             'subjects', 'Thêm môn học thành công!', 'Thêm môn học thất bại!');
export const useDeleteSubject = mkMutation('delete', (id) => `/subject/${id}`,     'subjects', 'Xóa môn học thành công!',  'Xóa môn học thất bại!');
export const useEditSubject   = mkMutation('put',    ({ id }) => `/subject/${id}`, 'subjects', 'Cập nhật thành công!',      'Cập nhật thất bại!');
