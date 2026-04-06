/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { usePosts } from "@/hooks/usePosts";
import { useCreatePost } from "@/hooks/useCreatePost";
import { useCreateComment } from "@/hooks/useCreateComment";
import { useToggleLike } from "@/hooks/useToggleLike";
import PostCard from "@/components/PostCard";
import Navbar from "@/components/Navbar";
import LeftSidebar from "@/components/LeftSidebar";
import RightSidebar from "@/components/RightSidebar";
import { uploadToCloudinary } from "@/utils/uploadToCloudinary";
import { ImageIcon } from "lucide-react";
import Image from "next/image";
import Loader from "@/components/Loader";

export default function FeedPage() {
  const { data: posts, isLoading } = usePosts();
  const { mutate: createPost } = useCreatePost();
  const { mutate: createComment } = useCreateComment();
  const { mutate: toggleLike } = useToggleLike();

  const [postText, setPostText] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [commentText, setCommentText] = useState<{ [key: string]: string }>({});

  const handlePost = async () => {
    if (!postText.trim() && !imageFile) return;

    let imageUrl = "";

    if (imageFile) {
      imageUrl = await uploadToCloudinary(imageFile);
    }

    createPost({
      content: postText,
      image: imageUrl,
      visibility: "public",
    });

    setPostText("");
    setImageFile(null);
  };

  const handleComment = (postId: string) => {
    if (!commentText[postId]) return;

    createComment({
      post: postId,
      text: commentText[postId],
    });

    setCommentText((prev) => ({ ...prev, [postId]: "" }));
  };

  if (isLoading) return <Loader />;

  return (
    <div>
      <Navbar />

      <div className="grid lg:grid-cols-12 gap-6 px-6 py-6 bg-gray-50 min-h-screen lg:px-32">
        <LeftSidebar />

        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden">
                <Image
                  src="/images/user-default-img.webp"
                  alt="user"
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                />
              </div>

              <textarea
                value={postText}
                onChange={(e) => setPostText(e.target.value)}
                placeholder="Write something..."
                className="flex-1 bg-gray-100 rounded-xl px-4 py-3 text-sm outline-none resize-none focus:bg-gray-50 transition"
                rows={2}
              />
            </div>

            {imageFile && (
              <div className="mt-4 rounded-xl overflow-hidden border">
                <img
                  src={URL.createObjectURL(imageFile)}
                  className="w-full object-cover max-h-[300px]"
                />
              </div>
            )}

            <div className="flex justify-between items-center mt-4">
              <label className="flex items-center gap-2 text-gray-500 cursor-pointer hover:text-blue-600 transition">
                <ImageIcon size={18} />
                <span className="text-sm">Photo</span>
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                />
              </label>

              <button
                onClick={handlePost}
                className="bg-blue-600 text-white px-5 py-2 rounded-xl text-sm font-medium hover:bg-blue-700 transition disabled:opacity-50"
                disabled={!postText.trim() && !imageFile}
              >
                Post
              </button>
            </div>
          </div>

          {posts?.map((post: any) => (
            <PostCard
              key={post._id}
              post={post}
              toggleLike={toggleLike}
              commentText={commentText}
              setCommentText={setCommentText}
              handleComment={handleComment}
            />
          ))}
        </div>

        <RightSidebar />
      </div>
    </div>
  );
}
