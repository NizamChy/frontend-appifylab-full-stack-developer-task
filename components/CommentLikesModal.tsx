"use client";

import { useGetCommentLikes } from "@/hooks/useGetCommentLikes";

export default function CommentLikesModal({ commentId, onClose }: any) {
  const { data = [], isLoading } = useGetCommentLikes(commentId, true);

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
      <div className="bg-white w-100 p-4 rounded-xl">
        <div className="flex justify-between items-center">
          <h2 className="font-semibold text-lg">Comment Reactions</h2>
          <button onClick={onClose} className="text-gray-500">
            ✕
          </button>
        </div>

        {data.map((l: any) => (
          <div key={l._id} className="flex justify-between py-2">
            <p>
              {l.user.firstName} {l.user.lastName}
            </p>
            <span>{["👍", "👍", "❤️", "😂", "😮"][l.type]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
