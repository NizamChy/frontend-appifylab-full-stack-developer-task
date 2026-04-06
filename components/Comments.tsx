/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { useGetComments } from "@/hooks/useGetComments";
import { useToggleCommentLike } from "@/hooks/useToggleCommentLike";
import { useReplyComment } from "@/hooks/useReplyComment";
import { Heart } from "lucide-react";
import CommentLikesModal from "./CommentLikesModal";
import Image from "next/image";
import Loader from "./Loader";

export default function Comments({ postId }: { postId: string }) {
  const { data: comments, isLoading } = useGetComments(postId);
  const { mutate: toggleCommentLike } = useToggleCommentLike();
  const { mutate: replyComment } = useReplyComment();

  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState<{ [key: string]: string }>({});
  const [selectedComment, setSelectedComment] = useState<string | null>(null);

  const [expanded, setExpanded] = useState<{ [key: string]: boolean }>({});
  const [showAll, setShowAll] = useState(false);

  const openLikesModal = (id: string) => {
    setSelectedComment(id);
  };

  if (isLoading) return <Loader />;
  if (!comments?.length)
    return <p className="text-sm text-center py-2">No comments yet</p>;

  const rootComments = comments;
  const commentsToShow = showAll ? rootComments : rootComments.slice(0, 2);

  return (
    <>
      <div className="mt-4">
        {renderComments(
          commentsToShow,
          toggleCommentLike,
          replyComment,
          replyingTo,
          setReplyingTo,
          replyText,
          setReplyText,
          postId,
          openLikesModal,
          expanded,
          setExpanded,
        )}

        {!showAll && rootComments.length > 2 ? (
          <button
            onClick={() => setShowAll(true)}
            className="text-xs text-blue-500 mt-2"
          >
            View all {rootComments.length} comments
          </button>
        ) : (
          <button
            onClick={() => setShowAll(false)}
            className="text-xs text-blue-500 mt-2"
          >
            View all less comments
          </button>
        )}
      </div>

      {selectedComment && (
        <CommentLikesModal
          commentId={selectedComment}
          onClose={() => setSelectedComment(null)}
        />
      )}
    </>
  );
}

const renderComments = (
  comments: any[],
  toggleCommentLike: any,
  replyComment: any,
  replyingTo: string | null,
  setReplyingTo: any,
  replyText: any,
  setReplyText: any,
  postId: string,
  openLikesModal: (id: string) => void,
  expanded: any,
  setExpanded: any,
  level = 0,
) => {
  const timeAgo = (date: string) => {
    const seconds = Math.floor(
      (new Date().getTime() - new Date(date).getTime()) / 1000,
    );

    if (seconds < 60) return "just now";

    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;

    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return comments.map((c) => (
    <div
      key={c._id}
      className="mt-3 relative"
      style={{ marginLeft: (level || 0) * 16 }}
    >
      {level > 0 && (
        <div className="absolute left-[-10px] top-0 bottom-0 w-[2px] bg-gray-300" />
      )}

      {console.log("comments :", comments)}

      <div className="bg-gray-100 p-3 rounded-lg">
        <div className="flex items-center gap-2">
          <Image
            src="/images/user-default-img.webp"
            alt="User"
            width={24}
            height={24}
            className="rounded-full"
          />
          <p className="font-semibold text-sm">
            {c.user?.firstName} {c.user?.lastName}
          </p>
        </div>

        <p className="text-sm text-gray-700">{c.text}</p>

        <div className="flex gap-4 text-xs text-gray-500 mt-2 items-center">
          <p className="text-xs text-gray-500">
            {timeAgo(c.createdAt)} •{" "}
            <span
              onClick={() => openLikesModal(c._id)}
              className="cursor-pointer hover:underline"
            >
              {c?.likes?.length || 0} likes
            </span>
          </p>

          {/* <span
            onClick={() => openLikesModal(c._id)}
            className="cursor-pointer hover:underline"
          >
            {c?.likes?.length || 0} likes
          </span> */}

          <button
            onClick={() => toggleCommentLike({ id: c._id, type: 1 })}
            className={`flex items-center gap-1 ${c.isLiked ? "text-red-500" : ""}`}
          >
            <Heart size={14} className={c.isLiked ? "fill-red-500" : ""} />
          </button>

          <button onClick={() => setReplyingTo(c._id)}>Reply</button>
        </div>

        {replyingTo === c._id && (
          <div className="flex gap-2 mt-3">
            <input
              type="text"
              value={replyText[c._id] || ""}
              onChange={(e) =>
                setReplyText((prev: any) => ({
                  ...prev,
                  [c._id]: e.target.value,
                }))
              }
              placeholder="Write a reply..."
              className="flex-1 border border-gray-500 rounded-full px-4 py-2 text-sm"
            />

            <button
              onClick={() => {
                if (!replyText[c._id]) return;

                replyComment({
                  post: postId,
                  text: replyText[c._id],
                  parentComment: c._id,
                });

                setReplyText((prev: any) => ({ ...prev, [c._id]: "" }));
                setReplyingTo(null);
              }}
              className="bg-blue-500 text-white px-4 rounded-full"
            >
              Reply
            </button>
          </div>
        )}

        {c.replies?.length > 0 && (
          <button
            onClick={() =>
              setExpanded((prev: any) => ({ ...prev, [c._id]: !prev[c._id] }))
            }
            className="text-xs text-blue-500 mt-2"
          >
            {expanded[c._id]
              ? "Hide replies"
              : `View ${c.replies.length} replies`}
          </button>
        )}
      </div>

      {expanded[c._id] &&
        c.replies?.length > 0 &&
        renderComments(
          c.replies,
          toggleCommentLike,
          replyComment,
          replyingTo,
          setReplyingTo,
          replyText,
          setReplyText,
          postId,
          openLikesModal,
          expanded,
          setExpanded,
          level + 1,
        )}
    </div>
  ));
};
