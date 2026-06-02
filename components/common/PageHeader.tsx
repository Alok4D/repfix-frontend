"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
    title: string;
    description?: string;
    showBackButton?: boolean;
    className?: string;
    action?: React.ReactNode;
}

export const PageHeader = ({ title, description, showBackButton = false, className, action }: PageHeaderProps) => {
    const router = useRouter();

    return (
        <div className={cn("mb-8 flex justify-between items-start", className)}>
            <div className="w-full">
                {showBackButton && (
                    <Button
                        variant="link"
                        onClick={() => router.back()}
                        className="flex items-center gap-2 text-[#319EF6] p-0 no-underline hover:no-underline font-medium mb-4 h-auto"
                    >
                        <ArrowLeft className="w-4 h-4" /> Back
                    </Button>
                )}

                <h1 className="text-3xl font-medium text-white mb-1">
                    {title}
                </h1>

                {description && (
                    <p className="text-[#8B95A5] text-[15px]">
                        {description}
                    </p>
                )}
            </div>

            {action && (
                <div className="flex-shrink-0 ml-4">
                    {action}
                </div>
            )}
        </div>
    );
};