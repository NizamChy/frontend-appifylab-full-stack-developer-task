import { useMutation } from "@tanstack/react-query";
import { axiosInstance } from "../lib/axios";

interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export const useRegister = () => {
  return useMutation({
    mutationFn: async (data: RegisterPayload) => {
      const res = await axiosInstance.post("/user/register", data);
      return res.data;
    },
  });
};
