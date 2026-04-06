import { useMutation } from "@tanstack/react-query";
import { axiosInstance } from "@/lib/axios";

interface LoginPayload {
  email: string;
  password: string;
}

export const useLogin = () => {
  return useMutation({
    mutationFn: async (data: LoginPayload) => {
      const res = await axiosInstance.post("/auth/login", data);
      return res.data;
    },
  });
};
