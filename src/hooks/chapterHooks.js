import { mkQuery, mkMutation } from './adminHooks';

export const useGetChapters   = mkQuery('chapters', '/chapter/pageable');

export const useAddChapter    = mkMutation('post',   () => '/chapter',             'chapters', 'Thêm chương thành công!', 'Thêm chương thất bại!');
export const useDeleteChapter = mkMutation('delete', (id) => `/chapter/${id}`,     'chapters', 'Xóa chương thành công!',  'Xóa chương thất bại!');
export const useEditChapter   = mkMutation('put',    ({ id }) => `/chapter/${id}`, 'chapters', 'Cập nhật thành công!',     'Cập nhật thất bại!');
