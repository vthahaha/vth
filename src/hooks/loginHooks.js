import { useMutation, useQuery } from "@tanstack/react-query";
import axiosClient from "./axiosClient";

export const useLogin = () => {
  return useMutation({
    mutationFn: async (data) => {
      const res = await axiosClient.post("/user/login", data);
      return res.data;
    },
    onSuccess: (data) => {
      localStorage.setItem("access_token", data.accessToken);
    },
  });
};


export const useGetMe = () => {
  return useQuery({
    queryKey: ["user-me"],
    queryFn: async () => {
      const res = await axiosClient.get("/user/info/me");
      return res.data;
    },
    enabled: !!localStorage.getItem("access_token"), 
  });
};