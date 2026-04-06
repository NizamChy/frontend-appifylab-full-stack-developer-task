import { axiosInstance } from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";

export const useGetCommentLikes = (commentId: string, enabled: boolean) => {
  return useQuery({
    queryKey: ["commentLikes", commentId],
    queryFn: async () => {
      const res = await axiosInstance.get(`/comments/${commentId}/likes`);
      return res.data.data.likes;
    },
    enabled,
  });
};
