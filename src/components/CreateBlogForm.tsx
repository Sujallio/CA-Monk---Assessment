import { useState } from "react";
import { useCreateBlog } from "@/hooks/useBlog";
import type { CreateBlogInput } from "@/types/blog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { X } from "lucide-react";

interface CreateBlogFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function CreateBlogForm({ onSuccess, onCancel }: CreateBlogFormProps) {
  const [formData, setFormData] = useState<CreateBlogInput>({
    title: "",
    description: "",
    content: "",
    coverImage: "",
    category: [],
  });
  const [categoryInput, setCategoryInput] = useState("");

  const createBlog = useCreateBlog();

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddCategory = () => {
    if (categoryInput.trim() && !formData.category.includes(categoryInput)) {
      setFormData((prev) => ({
        ...prev,
        category: [...prev.category, categoryInput],
      }));
      setCategoryInput("");
    }
  };

  const handleRemoveCategory = (category: string) => {
    setFormData((prev) => ({
      ...prev,
      category: prev.category.filter((c) => c !== category),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.description || !formData.content) {
      alert("Please fill in all required fields");
      return;
    }

    if (formData.category.length === 0) {
      alert("Please add at least one category");
      return;
    }

    try {
      await createBlog.mutateAsync(formData);
      setFormData({
        title: "",
        description: "",
        content: "",
        coverImage: "",
        category: [],
      });
      onSuccess?.();
    } catch (error) {
      console.error("Error creating blog:", error);
      alert("Failed to create blog");
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Create New Blog</CardTitle>
        <CardDescription>Add a new blog post to the collection</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Title *</label>
            <Input
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Enter blog title"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Description *</label>
            <Textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Enter blog description"
              rows={3}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Cover Image URL</label>
            <Input
              name="coverImage"
              value={formData.coverImage}
              onChange={handleInputChange}
              placeholder="Enter cover image URL"
              type="url"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Content *</label>
            <Textarea
              name="content"
              value={formData.content}
              onChange={handleInputChange}
              placeholder="Enter blog content"
              rows={6}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Categories *</label>
            <div className="flex gap-2 mb-2">
              <Input
                value={categoryInput}
                onChange={(e) => setCategoryInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddCategory();
                  }
                }}
                placeholder="Add a category"
              />
              <Button
                type="button"
                onClick={handleAddCategory}
                variant="outline"
              >
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.category.map((cat) => (
                <span
                  key={cat}
                  className="inline-flex items-center gap-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-100 text-sm font-semibold px-3 py-1 rounded"
                >
                  {cat}
                  <button
                    type="button"
                    onClick={() => handleRemoveCategory(cat)}
                    className="hover:text-blue-900 dark:hover:text-blue-50"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Button
              type="submit"
              disabled={createBlog.isPending}
            >
              {createBlog.isPending ? "Creating..." : "Create Blog"}
            </Button>
            {onCancel && (
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
            )}
          </div>

          {createBlog.isError && (
            <p className="text-red-500 text-sm">
              Error creating blog. Please try again.
            </p>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
