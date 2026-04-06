/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useMemo } from "react";
import { useGetPostLikes } from "@/hooks/useGetPostLikes";
import Loader from "./Loader";

const reactions = [
  { type: 0, label: "All", emoji: "All" },
  { type: 1, emoji: "👍" },
  { type: 2, emoji: "❤️" },
  { type: 3, emoji: "😂" },
  { type: 4, emoji: "😮" },
];

export default function LikesModal({
  postId,
  onClose,
}: {
  postId: string;
  onClose: () => void;
}) {
  const { data = [], isLoading } = useGetPostLikes(postId, true);
  const [active, setActive] = useState(0);

  const counts = useMemo(() => {
    const map: any = {};
    data.forEach((d: any) => {
      map[d.type] = (map[d.type] || 0) + 1;
    });
    return map;
  }, [data]);

  const filtered = useMemo(() => {
    if (active === 0) return data;
    return data.filter((d: any) => d.type === active);
  }, [active, data]);

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 h-full">
      <div className="bg-white w-105 rounded-2xl shadow-xl overflow-hidden">
        <div className="p-4 flex justify-between items-center">
          <h2 className="font-semibold text-lg">Reactions</h2>
          <button onClick={onClose} className="text-gray-500">
            ✕
          </button>
        </div>

        <div className="flex gap-4 px-4 pt-2">
          {reactions.map((r) => (
            <button
              key={r.type}
              onClick={() => setActive(r.type)}
              className={`flex items-center gap-1 pb-2 border-b-2 ${
                active === r.type
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500"
              }`}
            >
              <span>{r.emoji}</span>
              {r.type === 0 ? data.length : counts[r.type] || 0}
            </button>
          ))}
        </div>

        <div className="max-h-100 overflow-y-auto p-3 space-y-2">
          {isLoading && <Loader />}

          {!isLoading && !filtered.length && (
            <p className="text-sm text-gray-500">No reactions</p>
          )}

          {filtered.map((item: any) => (
            <div
              key={item._id}
              className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 transition"
            >
              <div>
                <p className="text-sm font-medium">
                  {item.user.firstName} {item.user.lastName}
                  {/* {item.user._id === currentUserId && " (You)"} */}
                </p>
                <p className="text-xs text-gray-500">{item.user.email}</p>
              </div>

              <span className="text-xl">
                {reactions.find((r) => r.type === item.type)?.emoji}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
