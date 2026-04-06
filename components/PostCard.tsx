"use client";

import Image from "next/image";
import { MessageCircle, Share2 } from "lucide-react";
import ReactionButton from "./ReactionButton";
import Comments from "./Comments";
import { useState } from "react";
import LikesModal from "./LikesModal";

export default function PostCard({
  post,
  toggleLike,
  commentText,
  setCommentText,
  handleComment,
}: any) {
  const [showLikes, setShowLikes] = useState(false);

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

  return (
    <>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center gap-3 mb-3">
          <Image
            src="/images/user-default-img.webp"
            alt=""
            width={42}
            height={42}
            className="rounded-full"
          />
          <div>
            <h3 className="font-semibold">
              {post.author?.firstName} {post.author?.lastName}
            </h3>

            <p className="text-xs text-gray-500">
              {timeAgo(post.createdAt)} • {post?.visibility}
            </p>
          </div>
        </div>

        <p className="mb-3">{post?.content}</p>

        {post.image && (
          <img src={post?.image} className="w-full rounded-lg mb-3" />
        )}

        <div className="flex justify-between text-sm text-gray-500 border-b border-gray-200 pb-2">
          <span
            className="cursor-pointer hover:underline"
            onClick={() => setShowLikes(true)}
          >
            {post?.likes?.length || 0} likes
          </span>

          {/* <span>{post?.commentsCount || 0} comments</span> */}
        </div>

        <div className="flex justify-around py-2 text-gray-600">
          <ReactionButton post={post} toggleLike={toggleLike} />

          <button className="flex items-center gap-1 hover:text-blue-500">
            <MessageCircle size={18} /> Comment
          </button>

          <button className="flex items-center gap-1 hover:text-green-500">
            <Share2 size={18} /> Share
          </button>
        </div>

        <div className="flex gap-2 mt-3">
          <input
            type="text"
            value={commentText[post._id] || ""}
            onChange={(e) =>
              setCommentText({
                ...commentText,
                [post._id]: e.target.value,
              })
            }
            placeholder="Write a comment..."
            className="flex-1 border border-gray-200 outline-none rounded-full px-4 py-2 text-sm"
          />
          <button
            onClick={() => handleComment(post._id)}
            className="bg-blue-500 text-white px-4 rounded-full"
          >
            Send
          </button>
        </div>

        <Comments postId={post._id} />
      </div>

      {showLikes && (
        <LikesModal postId={post._id} onClose={() => setShowLikes(false)} />
      )}
    </>
  );
}
