import { mkQuery, mkMutation } from './adminHooks';

export const useGetTeachers   = mkQuery('teachers', '/teacher/pageable');

export const useAddTeacher    = mkMutation('post',   () => '/teacher',             'teachers', 'Thêm giảng viên thành công!', 'Thêm giảng viên thất bại!');
export const useDeleteTeacher = mkMutation('delete', (id) => `/teacher/${id}`,     'teachers', 'Xóa giảng viên thành công!',  'Xóa giảng viên thất bại!');
export const useEditTeacher   = mkMutation('put',    ({ id }) => `/teacher/${id}`, 'teachers', 'Cập nhật thành công!',         'Cập nhật thất bại!');
