"use client";

import { useForm } from "react-hook-form";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import {
    Bold, Italic, Underline, Type, List,
    AlignCenter, AlignLeft, AlignRight, AlignJustify,
    Copy,
    Loader
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ImageUpload } from "./ImageUpload";

interface BlogFormValues {
    title: string;
    tags: string;
    content: string;
    featuredImage?: File | null;
}

interface BlogFormProps {
    initialData?: Partial<BlogFormValues> & { imageUrl?: string };
    onSubmit: (data: BlogFormValues) => void;
    isEditing?: boolean;
    isLoading?: boolean;
}

export const BlogForm = ({ initialData, onSubmit, isEditing, isLoading }: BlogFormProps) => {
    const router = useRouter();
    const { register, handleSubmit, setValue } = useForm<BlogFormValues>({
        defaultValues: {
            title: initialData?.title || "",
            tags: initialData?.tags || "",
            content: initialData?.content || "",
        }
    });

    const editorRef = useRef<HTMLDivElement>(null);

    const handleImage = (file: File | null) => {
        setValue("featuredImage", file);
    };

    const syncContent = () => {
        setValue("content", editorRef.current?.innerHTML || "");
    };

    const execCmd = (command: string, value?: string) => {
        editorRef.current?.focus();
        document.execCommand(command, false, value);
        syncContent();
    };

    const handleBulletList = () => {
        editorRef.current?.focus();
        const selection = window.getSelection();
        if (!selection || selection.rangeCount === 0) return;

        const range = selection.getRangeAt(0);
        const selectedText = range.toString().trim();
        if (!selectedText) return;

        const parentUl = selection.anchorNode?.parentElement?.closest("ul");
        if (parentUl) {
            const plainText = document.createTextNode(parentUl.innerText);
            parentUl.replaceWith(plainText);
            syncContent();
            return;
        }

        const lines = selectedText.split("\n").filter(l => l.trim() !== "");
        const ul = document.createElement("ul");
        ul.style.listStyleType = "disc";
        ul.style.paddingLeft = "1.5rem";
        lines.forEach(line => {
            const li = document.createElement("li");
            li.textContent = line;
            ul.appendChild(li);
        });

        range.deleteContents();
        range.insertNode(ul);
        selection.removeAllRanges();
        syncContent();
    };

    const handleCopy = () => {
        const text = editorRef.current?.innerText || "";
        navigator.clipboard.writeText(text);
    };

    const handleFormSubmit = (data: BlogFormValues) => {
        onSubmit(data);
    };

    return (
        <>
            <style>{`
                .blog-editor:empty::before {
                    content: attr(data-placeholder);
                    color: #6b7280;
                    pointer-events: none;
                }
            `}</style>
            <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
                <div className="bg-[#1e293b]/20 border border-white/10 rounded-2xl p-6 space-y-4 shadow-xl">
                    <Input
                        {...register("title")}
                        placeholder="Post Title"
                        className="bg-[#1e293b]/40 border-white/10 text-gray-200 h-12 rounded-lg"
                    />
                    <Input
                        {...register("tags")}
                        placeholder="Write Category Tags"
                        className="bg-[#1e293b]/40 border-white/10 text-gray-200 h-12 rounded-lg"
                    />

                    {/* Toolbar */}
                    <div className="flex items-center gap-2 p-2 bg-[#1e293b]/60 border border-white/10 rounded-lg overflow-x-auto">
                        <div className="flex gap-1">
                            <ToolbarButton title="Bold" icon={<Bold size={16} />} onClick={() => execCmd("bold")} />
                            <ToolbarButton title="Italic" icon={<Italic size={16} />} onClick={() => execCmd("italic")} />
                            <ToolbarButton title="Underline" icon={<Underline size={16} />} onClick={() => execCmd("underline")} />
                            <ToolbarButton title="Heading" icon={<Type size={16} />} onClick={() => execCmd("formatBlock", "<h2>")} />
                        </div>
                        <div className="w-px h-6 bg-white/10 mx-1" />
                        <div className="flex gap-1">
                            <ToolbarButton title="Bullet List" icon={<List size={16} />} onClick={handleBulletList} />
                            <ToolbarButton title="Align Left" icon={<AlignLeft size={16} />} onClick={() => execCmd("justifyLeft")} />
                            <ToolbarButton title="Align Center" icon={<AlignCenter size={16} />} onClick={() => execCmd("justifyCenter")} />
                            <ToolbarButton title="Align Right" icon={<AlignRight size={16} />} onClick={() => execCmd("justifyRight")} />
                            <ToolbarButton title="Justify" icon={<AlignJustify size={16} />} onClick={() => execCmd("justifyFull")} />
                        </div>
                        <ToolbarButton title="Copy" icon={<Copy size={16} />} onClick={handleCopy} className="ml-auto" />
                    </div>

                    {/* Editor */}
                    <div
                        ref={editorRef}
                        contentEditable
                        suppressContentEditableWarning
                        onInput={syncContent}
                        data-placeholder="Type something...."
                        className="blog-editor w-full text-gray-200 p-4 rounded-xl focus:outline-none prose prose-invert max-w-none overflow-y-auto"
                        style={{
                            backgroundColor: "rgba(255, 255, 255, 0.05)",
                            height: "600px",
                        }}
                        dangerouslySetInnerHTML={initialData?.content ? { __html: initialData.content } : undefined}
                    />
                </div>

                <ImageUpload
                    onImageChange={handleImage}
                    defaultImage={initialData?.imageUrl}
                />
                <div className="flex gap-4">
                    <Button
                        type="button"
                        onClick={() => router.back()}
                        className="flex-1 bg-transparent border border-[#319EF6] text-[#319EF6] hover:bg-[#319EF6]/10 h-14 rounded-md text-lg font-medium shadow-lg transition-all"
                    >
                        Back
                    </Button>
                    <Button
                        type="submit"
                        disabled={isLoading}
                        className="flex-1 bg-[#319EF6] hover:bg-[#2b8cdb] text-white h-14 rounded-md text-lg font-medium shadow-lg disabled:opacity-70"
                    >
                        {isLoading ? (
                            <span className="flex items-center gap-2">
                                <Loader className="w-5 h-5 animate-spin" />
                                {isEditing ? "Updating..." : "Publishing..."}
                            </span>
                        ) : (
                            isEditing ? "Edit Post" : "Publish"
                        )}
                    </Button>
                </div>
            </form>
        </>
    );
};

const ToolbarButton = ({
    icon,
    onClick,
    className,
    title,
}: {
    icon: React.ReactNode;
    onClick?: () => void;
    className?: string;
    title?: string;
}) => (
    <button
        type="button"
        title={title}
        onMouseDown={(e) => {
            e.preventDefault();
            onClick?.();
        }}
        className={`p-2 hover:bg-white/10 rounded-md text-gray-400 hover:text-white transition-colors ${className}`}
    >
        {icon}
    </button>
);