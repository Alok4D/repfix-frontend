import { cn } from "@/lib/utils";

interface InfoBlockProps {
    label: string;
    children: React.ReactNode;
    className?: string;
}

export const InfoBlock = ({ label, children, className }: InfoBlockProps) => (
    <div className={cn("space-y-1.5", className)}>
        <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            {label}
        </p>
        <div className="text-[13px] text-slate-200">{children}</div>
    </div>
);