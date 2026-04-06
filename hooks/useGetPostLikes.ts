import { useQuery } from "@tanstack/react-query";
import { axiosInstance } from "@/lib/axios";

export const useGetPostLikes = (postId: string, enabled: boolean) => {
  return useQuery({
    queryKey: ["postLikes", postId],
    queryFn: async () => {
      const res = await axiosInstance.get(`/posts/${postId}/likes`);
      return res.data.data;
    },
    enabled,
  });
};
