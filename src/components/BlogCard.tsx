import type { Blog } from "@/types/blog";
import { cn } from "@/lib/utils";

interface BlogCardProps {
  blog: Blog;
  isSelected?: boolean;
  onClick?: () => void;
}

export function BlogCard({ blog, isSelected, onClick }: BlogCardProps) {
  const formattedDate = new Date(blog.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      FINANCE: "text-blue-600",
      TECH: "text-purple-600",
      CAREER: "text-green-600",
      REGULATIONS: "text-red-600",
      EDUCATION: "text-yellow-600",
      LIFESTYLE: "text-pink-600",
    };
    return colors[category] || "text-gray-600";
  };

  return (
    <div
      onClick={onClick}
      className={cn(
        "p-4 border-l-4 cursor-pointer transition-all hover:bg-gray-50",
        isSelected ? "border-l-indigo-600 bg-gray-50" : "border-l-gray-300"
      )}
    >
      <div className="flex items-start gap-2 mb-2">
        <span className={`text-xs font-semibold uppercase ${getCategoryColor(blog.category[0])}`}>
          {blog.category[0]}
        </span>
        <span className="text-xs text-gray-500">{formattedDate}</span>
      </div>
      <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">{blog.title}</h3>
      <p className="text-sm text-gray-600 line-clamp-2 mb-2">
        {blog.description}
      </p>
      {blog.category.some((cat) => cat === "Featured" || cat === "FEATURED") && (
        <span className="inline-block text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
          Featured
        </span>
      )}
    </div>
  );
}
