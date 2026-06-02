import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export const BlogHeader = () => {
    const router = useRouter();

    return (
        <div className="flex justify-between items-center mb-8">
            <div>
                <h1 className="text-3xl font-medium text-white mb-1">Blog Management</h1>
                <p className="text-[#8B95A5] text-[15px]">Write & Manage your blog post</p>
            </div>
            <Button
                onClick={() => router.push("/admin-dashboard/blog/create")}
                className="bg-[#319EF6] hover:bg-blue-600 text-white px-6 py-2 rounded-xl h-12"
            >
                Create Post
            </Button>
        </div>
    );
};