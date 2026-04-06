"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Heart } from "lucide-react";

const reactions = [
  { type: 1, emoji: "👍" },
  { type: 2, emoji: "❤️" },
  { type: 3, emoji: "😂" },
  { type: 4, emoji: "😮" },
];

export default function ReactionButton({ post, toggleLike }: any) {
  const [show, setShow] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      <button
        onClick={() => toggleLike(post._id)}
        className={`flex items-center gap-1 ${
          post.isLiked ? "text-red-500" : ""
        }`}
      >
        <Heart size={18} className={post.isLiked ? "fill-red-500" : ""} />
        {post?.likes?.length || 0}
      </button>

      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-full mb-2 flex gap-2 bg-white shadow-lg rounded-full px-3 py-1"
          >
            {reactions.map((r) => (
              <span
                key={r.type}
                className="cursor-pointer text-xl hover:scale-125 transition"
                onClick={() => toggleLike(post._id)}
              >
                {r.emoji}
              </span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
