import { User, FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { InfoBlock } from "./info-block";
import { TransactionData } from '@/lib/types/transaction';

export const BasicInfo = ({ data }: { data: TransactionData }) => (
    <Card className="bg-[#111827] border-slate-800/60 shadow-none rounded-xl overflow-hidden">
        <CardHeader className="bg-slate-800/20 border-b border-slate-800/50 py-4 px-6 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-bold text-slate-200 uppercase tracking-widest">
                Client & Transaction Info
            </CardTitle>
            <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-tighter">Live Record</span>
            </div>
        </CardHeader>

        <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-6">
                    <InfoBlock label="Transaction Type">
                        <Badge className="bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/20 rounded-lg px-3 py-1 text-xs font-semibold">
                            {data.type}
                        </Badge>
                    </InfoBlock>

                    <InfoBlock label="Client Details">
                        <div className="flex items-start gap-3 mt-1">
                            <div className="bg-slate-800 p-2 rounded-lg border border-slate-700/50">
                                <User size={20} className="text-slate-400" />
                            </div>
                            <div>
                                <p className="text-white font-bold text-base leading-none mb-1">{data.user.name}</p>
                                <p className="text-slate-500 text-sm font-medium">{data.user.email}</p>
                            </div>
                        </div>
                    </InfoBlock>
                </div>

                <div className="space-y-6">
                    <InfoBlock label="Related Order">
                        <div className="flex items-center gap-3 mt-1 group cursor-pointer">
                            <div className="bg-slate-800 p-2 rounded-lg border border-slate-700/50 group-hover:border-blue-500/50 transition-colors">
                                <FileText size={20} className="text-slate-400 group-hover:text-blue-400 transition-colors" />
                            </div>
                            <div>
                                <p className="text-blue-400 font-bold text-base leading-none group-hover:underline">{data.orderId}</p>
                                <p className="text-slate-500 text-xs font-medium uppercase mt-1">Order Identifier</p>
                            </div>
                        </div>
                    </InfoBlock>

                    <InfoBlock label="Record Created">
                        <div className="mt-1">
                            <p className="text-slate-200 text-sm font-semibold tracking-wide">
                                {data.createdAt}
                            </p>
                            <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mt-1">Server Timestamp</p>
                        </div>
                    </InfoBlock>
                </div>
            </div>
        </CardContent>
    </Card>
);