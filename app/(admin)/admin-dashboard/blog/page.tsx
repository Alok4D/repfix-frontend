"use client";

import { BlogTable } from "./_components/BlogTable";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

import { useGetBlogsQuery } from "@/lib/feature/blog/blogApi";
import { Loader } from "lucide-react";

export default function BlogManagementPage() {
    const { data: blogResponse, isLoading } = useGetBlogsQuery();
    const router = useRouter();

    return (
        <>
            <PageHeader
                title="Blog Management"
                description="Write & Manage your blog post"
                action={
                    <Button
                        onClick={() => router.push("/admin-dashboard/blog/create")}
                        className="bg-[#319EF6] hover:bg-blue-600 text-white px-6 py-2 rounded-xl h-12"
                    >
                        Create Post
                    </Button>
                }
            />

            {isLoading ? (
                <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
                    <Loader className="w-10 h-10 text-blue-500 animate-spin" />
                    <p className="text-gray-400 animate-pulse">Fetching latest blogs...</p>
                </div>
            ) : (
                <BlogTable posts={blogResponse?.data || []} />
            )}
        </>
    );
}