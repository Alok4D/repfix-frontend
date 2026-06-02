import { Badge } from "@/components/ui/badge";

interface SidebarItemProps {
    orderId?: string;
    name: string;
    time: string;
    tag: string;
    status: string;
    lastMsg: string;
    active?: boolean;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ orderId, name, time, tag, status, lastMsg, active }) => (
    <div className={`p-5 transition-all cursor-pointer relative ${active ? 'bg-white/5 border-l-2 border-[#319EF6]' : 'hover:bg-white/[0.02]'}`}>
        <div className="flex justify-between items-start mb-1.5 gap-2">
            <h4 className="font-normal text-white text-base tracking-tight truncate">{orderId ? `Order ${orderId}` : name}</h4>
            <span className="text-sm text-gray-400 font-normal flex-shrink-0">{time}</span>
        </div>
        {orderId && <p className="text-base font-normal text-gray-400 mb-2.5 truncate">{name}</p>}

        <div className="flex flex-wrap gap-2 mb-3">
            <Badge variant="outline" className={`rounded-sm p-2 px-3 font-normal text-xs border-[#319EF666] truncate max-w-[240px] inline-block ${tag === 'Billing' ? 'text-[#319EF6] bg-[#319EF61A]' : 'text-amber-400 bg-amber-400/10 border-amber-400/30'}`}>
                {tag}
            </Badge>
            <Badge variant="outline" className={`rounded-sm p-2 px-3 text-[10px] font-normal flex items-center gap-1.5 border-[#10B98166] ${status === 'Open' ? 'text-[#319EF6] border-[#319EF666] bg-[#319EF61A]' : 'text-[#10B981] bg-[#10B9811A]'}`}>
                {/* SVG logic stays same */}
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M6 11C8.76142 11 11 8.76142 11 6C11 3.23858 8.76142 1 6 1C3.23858 1 1 3.23858 1 6C1 8.76142 3.23858 11 6 11Z" stroke={`${status === 'Open' ? '#319EF6' : '#10B981'}`} stroke-opacity="0.8" />
                    <path d="M6 4V6" stroke={`${status === 'Open' ? '#319EF6' : '#10B981'}`} stroke-opacity="0.8" />
                    <path d="M6 8H6.005" stroke={`${status === 'Open' ? '#319EF6' : '#10B981'}`} stroke-opacity="0.8" />
                </svg>
                {status}
            </Badge>
        </div>

        <p className="text-base font-normal text-gray-400 line-clamp-2 leading-relaxed opacity-90 border-b pb-3 border-[#A6A6A6]">
            {lastMsg}
        </p>
    </div>
);

export default SidebarItem;