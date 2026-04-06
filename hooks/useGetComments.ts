import { useQuery } from "@tanstack/react-query";
import { axiosInstance } from "@/lib/axios";

export const useGetComments = (postId: string) => {
  return useQuery({
    queryKey: ["comments", postId],
    queryFn: async () => {
      const res = await axiosInstance.get(`/comments/${postId}`);
      return res.data.data;
    },
    enabled: !!postId,
  });
};
