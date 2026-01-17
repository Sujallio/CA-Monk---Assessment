import type { Blog } from "@/types/blog";
import { Button } from "./ui/button";
import { Share2, ThumbsUp, MessageCircle } from "lucide-react";

interface BlogDetailProps {
  blog: Blog | null;
  isLoading: boolean;
  onBack: () => void;
}

export function BlogDetail({ blog, isLoading, onBack }: BlogDetailProps) {
  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-64 bg-gray-200 rounded-lg animate-pulse"></div>
        <div className="space-y-4">
          <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-center text-gray-500">
          Select a blog to view details
        </p>
      </div>
    );
  }

  const formattedDate = new Date(blog.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const readTime = Math.ceil(blog.content.split(" ").length / 200);

  return (
    <div className="space-y-6 overflow-y-auto max-h-[calc(100vh-200px)] pr-4">
      {/* Cover Image */}
      <div className="rounded-lg overflow-hidden">
        <img
          src={blog.coverImage}
          alt={blog.title}
          className="w-full h-80 object-cover"
        />
      </div>

      {/* Metadata */}
      <div className="grid grid-cols-3 gap-4 text-center border-b pb-4">
        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase">CATEGORY</p>
          <p className="text-sm font-semibold text-gray-900 mt-1">
            {blog.category.join(", ")}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase">READ TIME</p>
          <p className="text-sm font-semibold text-gray-900 mt-1">{readTime} Mins</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase">DATE</p>
          <p className="text-sm font-semibold text-gray-900 mt-1">{formattedDate}</p>
        </div>
      </div>

      {/* Title */}
      <h1 className="text-4xl font-bold text-gray-900 leading-tight">
        {blog.title}
      </h1>

      {/* Action Button */}
      <Button className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2">
        <Share2 className="w-4 h-4" />
        Share Article
      </Button>

      {/* Content */}
      <div className="prose prose-sm max-w-none">
        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
          {blog.content}
        </p>
      </div>

      {/* Author Section */}
      <div className="border-t pt-6 flex items-center gap-4">
        <div className="w-12 h-12 bg-indigo-600 rounded-full"></div>
        <div>
          <p className="font-semibold text-gray-900">Written by Arjun Mehta</p>
          <p className="text-sm text-gray-600">Senior Financial Analyst</p>
        </div>
      </div>

      {/* Engagement */}
      <div className="flex gap-4 border-t pt-4">
        <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
          <ThumbsUp className="w-5 h-5" />
          <span className="text-sm">Like</span>
        </button>
        <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
          <MessageCircle className="w-5 h-5" />
          <span className="text-sm">Comment</span>
        </button>
      </div>
    </div>
  );
}
