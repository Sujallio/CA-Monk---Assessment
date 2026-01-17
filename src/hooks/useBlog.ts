import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { Blog, CreateBlogInput } from "../types/blog";

const API_BASE_URL = "http://localhost:3001";

const blogKeys = {
  all: ["blogs"] as const,
  lists: () => [...blogKeys.all, "list"] as const,
  list: (filters: string) => [...blogKeys.lists(), { filters }] as const,
  details: () => [...blogKeys.all, "detail"] as const,
  detail: (id: number | string) => [...blogKeys.details(), id] as const,
};

// Fetch all blogs
const fetchBlogs = async (): Promise<Blog[]> => {
  const response = await fetch(`${API_BASE_URL}/blogs`);
  if (!response.ok) {
    throw new Error("Failed to fetch blogs");
  }
  return response.json();
};

// Fetch single blog by ID
const fetchBlogById = async (id: number): Promise<Blog> => {
  const response = await fetch(`${API_BASE_URL}/blogs/${id}`);
  if (!response.ok) {
    throw new Error("Failed to fetch blog");
  }
  return response.json();
};

// Create new blog
const createBlog = async (blog: CreateBlogInput): Promise<Blog> => {
  const response = await fetch(`${API_BASE_URL}/blogs`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...blog,
      date: new Date().toISOString(),
    }),
  });
  if (!response.ok) {
    throw new Error("Failed to create blog");
  }
  return response.json();
};

// Hook to get all blogs
export const useBlogs = () => {
  return useQuery({
    queryKey: blogKeys.lists(),
    queryFn: fetchBlogs,
  });
};

// Hook to get single blog by ID
export const useBlog = (id: number | null) => {
  return useQuery({
    queryKey: blogKeys.detail(id || 0),
    queryFn: () => fetchBlogById(id!),
    enabled: !!id,
  });
};

// Hook to create blog
export const useCreateBlog = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: blogKeys.lists() });
    },
  });
};
