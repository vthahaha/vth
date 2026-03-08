import axios from 'axios';
import { message } from 'antd';

const axiosClient = axios.create({
  baseURL: 'https://fakestoreapi.com',
  headers: {
    'Content-Type': 'application/json',
  timeout: 10000
  },
});

axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const {status} = error.response;
    if (status === 201) {
      message.success("Đăng nhập thành công!")
    } else if (status === 401) {
      message.error("Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.");
      localStorage.removeItem('access_token');
      window.location.href = '/Login';
    } else if (status === 403) {
      message.warning("Bạn không có quyền truy cập tính năng này")
    } else if (status === 500) {
      message.error("Lỗi hệ thống!");
    }
    return Promise.reject(error);
  }
);
export default axiosClient;