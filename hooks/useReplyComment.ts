import { useMutation, useQueryClient } from "@tanstack/react-query";
import { axiosInstance } from "@/lib/axios";

export const useReplyComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      post: string;
      text: string;
      parentComment: string;
    }) => {
      const res = await axiosInstance.post("/comments", data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments"] });
    },
  });
};
