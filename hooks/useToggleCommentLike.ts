"use client";

import { axiosInstance } from "@/lib/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useToggleCommentLike = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, type }: { id: string; type: number }) => {
      const res = await axiosInstance.patch(
        `/comments/${id}/like`,
        { type },
        {
          withCredentials: true,
        },
      );
      return res.data;
    },

    onMutate: async (commentId) => {
      await queryClient.cancelQueries({ queryKey: ["comments"] });

      const previousData = queryClient.getQueriesData({
        queryKey: ["comments"],
      });

      queryClient.setQueriesData({ queryKey: ["comments"] }, (oldData: any) => {
        if (!oldData) return oldData;

        const updateLikes = (comments: any[]): any[] => {
          return comments.map((c) => {
            if (c._id === commentId) {
              return {
                ...c,
                isLiked: !c.isLiked,
                likes: c.isLiked ? c.likes.slice(0, -1) : [...c.likes, "temp"],
              };
            }

            if (c.replies) {
              return {
                ...c,
                replies: updateLikes(c.replies),
              };
            }

            return c;
          });
        };

        return updateLikes(oldData);
      });

      return { previousData };
    },

    onError: (_err, _id, context) => {
      if (context?.previousData) {
        context.previousData.forEach(([key, data]: any) => {
          queryClient.setQueryData(key, data);
        });
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["comments"] });
    },
  });
};
