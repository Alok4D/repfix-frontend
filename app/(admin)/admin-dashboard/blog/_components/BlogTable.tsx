"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { TBlog, useDeleteBlogMutation } from "@/lib/feature/blog/blogApi";
import { Loader2, Trash2, Edit3, Loader } from "lucide-react";
import { toast } from "sonner";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface BlogTableProps {
    posts: TBlog[];
}

export const BlogTable = ({ posts }: BlogTableProps) => {
    const router = useRouter();
    const [deleteBlog, { isLoading: isDeleting }] = useDeleteBlogMutation();

    const handleDelete = async (id: string) => {
        try {
            await deleteBlog(id).unwrap();
            toast.success("Post deleted successfully!");
        } catch (error: any) {
            toast.error(error?.data?.message || "Failed to delete post");
        }
    };

    return (
        <div className="rounded-xl border border-white/10 bg-[#1e293b]/20 overflow-hidden shadow-2xl">
            <Table>
                <TableHeader className="bg-[#1e293b]/60">
                    <TableRow className="border-white/10 hover:bg-transparent">
                        <TableHead className="text-gray-200 font-semibold py-4 pl-6 text-sm uppercase tracking-wider">
                            Heading
                        </TableHead>
                        <TableHead className="text-gray-200 font-semibold py-4 text-sm uppercase tracking-wider">
                            Date
                        </TableHead>
                        <TableHead className="text-gray-200 font-semibold py-4 pr-6 text-right text-sm uppercase tracking-wider">
                            Action
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {posts.map((post) => (
                        <TableRow key={post.id} className="border-white/5 hover:bg-white/5 transition-colors">
                            <TableCell className="py-4 pl-6 text-gray-300 text-sm font-medium">
                                {post.title}
                            </TableCell>
                            <TableCell className="py-4 text-gray-400 text-sm">
                                {post.createdAt ? new Intl.DateTimeFormat("en-GB").format(new Date(post.createdAt)) : "N/A"}
                            </TableCell>
                            <TableCell className="py-4 pr-6 text-right">
                                <div className="flex justify-end gap-2">

                                    {/* Delete Dialog */}
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-9 w-9 text-red-500/70 hover:text-red-500 hover:bg-red-500/10"
                                            >
                                                <Trash2 className="h-5 w-5" />
                                            </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent className="bg-[#1e293b] border border-white/10 text-white rounded-2xl">
                                            <AlertDialogHeader>
                                                <AlertDialogTitle className="text-xl">Are you sure?</AlertDialogTitle>
                                                <AlertDialogDescription className="text-gray-400">
                                                    This action will remove the post permanently. Do you want to keep it or delete?
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter className="mt-4 gap-3">
                                                <AlertDialogCancel className="bg-transparent border-white/10 text-white hover:bg-white/5 h-11 px-6 rounded-xl">
                                                    Keep It
                                                </AlertDialogCancel>
                                                <AlertDialogAction
                                                    disabled={isDeleting}
                                                    onClick={() => handleDelete(post.id)}
                                                    className="bg-red-600 hover:bg-red-700 text-white border-none h-11 px-6 rounded-xl flex items-center gap-2"
                                                >
                                                    {isDeleting ? (
                                                        <>
                                                            <Loader className="h-4 w-4 animate-spin" />
                                                            Deleting...
                                                        </>
                                                    ) : (
                                                        "Delete"
                                                    )}
                                                </AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>

                                    {/* Edit Button → goes to /blog/edit/[id] with isEditing=true */}
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => router.push(`/admin-dashboard/blog/edit/${post.id}`)}
                                        className="h-9 w-9 text-[#319EF6] hover:text-blue-400 hover:bg-blue-500/10"
                                    >
                                        <Edit3 className="h-5 w-5" />
                                    </Button>
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
};