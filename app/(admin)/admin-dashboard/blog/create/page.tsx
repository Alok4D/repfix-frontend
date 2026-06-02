"use client";

import { toast } from "sonner";
import { BlogForm } from "./_components/BlogForm";
import { useCreateBlogMutation } from "@/lib/feature/blog/blogApi";
import { useRouter } from "next/navigation";

export default function BlogEditorPage({
  params,
}: {
  params?: { id: string };
}) {
  const isEditing = !!params?.id;
  const router = useRouter();
  const [createBlog, { isLoading }] = useCreateBlogMutation();

  const handleAction = async (data: any) => {
    try {
        const formData = new FormData();
        formData.append("title", data.title);
        formData.append("content", data.content);
        formData.append("tags", data.tags);
        if (data.featuredImage) {
            formData.append("image", data.featuredImage);
        }

        await createBlog(formData).unwrap();
        
        toast.success(
            isEditing ? "Post updated successfully!" : "Post published successfully!",
        );
        router.push("/admin-dashboard/blog");
    } catch (error: any) {
        toast.error(error?.data?.message || "Something went wrong while publishing the blog");
    }
  };

  return (
    <div>
      <div className="mb-10">
        <h1 className="text-2xl font-bold">Blog Management</h1>
        <p className="text-gray-400 text-sm mt-1">
          Write & Manage your blog post
        </p>
      </div>
      <BlogForm onSubmit={handleAction} isEditing={isEditing} isLoading={isLoading} />
    </div>
  );
}
