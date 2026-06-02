"use client";

import { useParams, useRouter } from "next/navigation";
import { BlogForm } from "../../create/_components/BlogForm";
import { toast } from "sonner";
import { useGetSingleBlogQuery, useUpdateBlogMutation } from "@/lib/feature/blog/blogApi";
import { Loader2 } from "lucide-react";

interface BlogFormValues {
    title: string;
    tags: string;
    content: string;
    featuredImage?: File | null;
}

export default function EditBlogPage() {
    const params = useParams();
    const id = params?.id as string;
    const router = useRouter();

    const { data: blogResponse, isLoading } = useGetSingleBlogQuery(id, { skip: !id });
    const [updateBlog, { isLoading: isUpdating }] = useUpdateBlogMutation();

    const handleUpdate = async (data: BlogFormValues) => {
        try {
            const formData = new FormData();
            formData.append("title", data.title);
            formData.append("content", data.content);
            formData.append("tags", data.tags);
            if (data.featuredImage) {
                formData.append("image", data.featuredImage);
            }

            await updateBlog({ id, body: formData }).unwrap();
            
            toast.success("Post updated successfully!");
            router.push("/admin-dashboard/blog");
        } catch (error: any) {
            toast.error(error?.data?.message || "Failed to update post");
        }
    };

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
                <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
                <p className="text-gray-400">Loading post data...</p>
            </div>
        );
    }

    const blogData = blogResponse?.data;

    if (!blogData) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <p className="text-red-400 text-lg font-medium">Post not found.</p>
            </div>
        );
    }

    const initialFormData = {
        title: blogData.title,
        content: blogData.content,
        tags: Array.isArray(blogData.tags) ? blogData.tags.join(", ") : blogData.tags,
        imageUrl: blogData.image,
    };

    return (
        <div>
            <div className="mb-10">
                <h1 className="text-2xl font-bold text-white">Edit Blog Post</h1>
                <p className="text-gray-400 text-sm mt-1">
                    Update your existing blog content and settings.
                </p>
            </div>
            <BlogForm
                initialData={initialFormData}
                onSubmit={handleUpdate}
                isEditing={true}
                isLoading={isUpdating}
            />
        </div>
    );
}