import { useState } from "react";
import { useBlogs, useBlog } from "@/hooks/useBlog";
import type { Blog } from "@/types/blog";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BlogCard } from "@/components/BlogCard";
import { BlogDetail } from "@/components/BlogDetail";
import { CreateBlogForm } from "@/components/CreateBlogForm";

function App() {
  const [selectedBlogId, setSelectedBlogId] = useState<number | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  const { data: blogs = [], isLoading: blogsLoading, error: blogsError } = useBlogs();
  const { data: selectedBlog, isLoading: blogLoading } = useBlog(selectedBlogId);

  const handleBlogSelect = (blog: Blog) => {
    setSelectedBlogId(blog.id);
    setShowCreateForm(false);
  };

  const handleCreateSuccess = () => {
    setShowCreateForm(false);
    setSelectedBlogId(null);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />

      {/* Header Section */}
      <div className="bg-white border-b border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">CA Monk Blog</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest trends in finance, accounting, and career growth
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {showCreateForm ? (
          <div className="max-w-2xl mx-auto">
            <CreateBlogForm
              onSuccess={handleCreateSuccess}
              onCancel={() => setShowCreateForm(false)}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Panel - Blog List */}
            <div className="lg:col-span-1">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Latest Articles</h2>
              <div className="space-y-4 max-h-[calc(100vh-300px)] overflow-y-auto pr-4">
                {blogsLoading ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="space-y-3 p-4 bg-gray-100 rounded-lg animate-pulse"
                      >
                        <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                        <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                      </div>
                    ))}
                  </div>
                ) : blogsError ? (
                  <div className="text-red-600 text-sm p-4 bg-red-50 rounded">
                    Failed to load blogs
                  </div>
                ) : blogs.length === 0 ? (
                  <div className="text-gray-500 text-sm p-4 text-center">
                    No blogs found.
                    <Button
                      onClick={() => setShowCreateForm(true)}
                      variant="link"
                      className="ml-2"
                    >
                      Create one
                    </Button>
                  </div>
                ) : (
                  blogs.map((blog) => (
                    <BlogCard
                      key={blog.id}
                      blog={blog}
                      isSelected={selectedBlogId === blog.id}
                      onClick={() => handleBlogSelect(blog)}
                    />
                  ))
                )}
              </div>
            </div>

            {/* Right Panel - Blog Detail */}
            <div className="lg:col-span-2">
              <BlogDetail
                blog={selectedBlog || null}
                isLoading={blogLoading}
                onBack={() => setSelectedBlogId(null)}
              />
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
