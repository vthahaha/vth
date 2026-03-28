import { mkQuery, mkMutation } from './adminHooks';

export const useGetStudents   = mkQuery('students', '/student/pageable');

export const useAddStudent    = mkMutation('post',   () => '/student',             'students', 'Thêm sinh viên thành công!', 'Thêm sinh viên thất bại!');
export const useDeleteStudent = mkMutation('delete', (id) => `/student/${id}`,     'students', 'Xóa sinh viên thành công!',  'Xóa sinh viên thất bại!');
export const useEditStudent   = mkMutation('put',    ({ id }) => `/student/${id}`, 'students', 'Cập nhật thành công!',        'Cập nhật thất bại!');
