import axiosClient from "../api/axiosClient";

export const getUsers = async ({ params }) => {
  const res = await axiosClient.get("/users", { params });
  return res;
};

export const getUserById = (id) => axiosClient.get(`/users/${id}`);

export const getMyProfile = () => axiosClient.get("/user/info/me");
