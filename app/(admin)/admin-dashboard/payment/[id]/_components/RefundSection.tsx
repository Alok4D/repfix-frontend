import { RotateCcw } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface RefundSectionProps {
    balance: number;
    onInitiate?: () => void;
    isRefunded?: boolean;
    isDisabled?: boolean;
    disabledReason?: string;
}

export const RefundSection = ({
    balance,
    onInitiate,
    isRefunded,
    isDisabled,
    disabledReason,
}: RefundSectionProps) => (
    <Card className={`bg-[#111827] border-slate-800/60 shadow-none rounded-xl overflow-hidden border-dashed border-2 ${isRefunded ? 'opacity-70' : ''}`}>
        <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-6">
                <div className={`p-2 rounded-full ${isRefunded ? 'bg-rose-500/10' : 'bg-blue-500/10'}`}>
                    <RotateCcw size={18} className={isRefunded ? 'text-rose-400' : 'text-blue-400'} />
                </div>
                <div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                        {isRefunded ? 'Already Refunded' : 'Refund Eligibility'}
                    </h3>
                    <p className="text-[11px] text-slate-500 font-medium">
                        {isRefunded ? 'No further actions required' : 'Policy-compliant transaction'}
                    </p>
                </div>
            </div>

            <div className="space-y-4">
                <div className="p-4 bg-slate-800/40 rounded-lg border border-slate-800/50">
                    <p className="text-xs text-slate-400 mb-1">Available for Refund</p>
                    <p className="text-lg font-bold text-white">${balance.toFixed(2)}</p>
                </div>

                <Button
                    onClick={onInitiate}
                    disabled={isRefunded || isDisabled}
                    className={`w-full font-bold py-6 rounded-xl transition-all duration-300 shadow-lg group ${
                        isRefunded || isDisabled
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed shadow-none' 
                        : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-900/20'
                    }`}
                >
                    <RotateCcw size={18} className={`mr-2 ${!isRefunded && !isDisabled && 'group-hover:rotate-180'} transition-transform duration-500`} />
                    {isRefunded ? 'Refund Completed' : isDisabled ? 'Refund Restricted' : 'Initiate Refund Process'}
                </Button>
                
                <p className="text-[10px] text-center text-slate-500 px-4">
                    {isDisabled && disabledReason
                        ? disabledReason
                        : isRefunded 
                        ? 'This transaction has been fully processed and cannot be refunded again.'
                        : 'Refunds are processed immediately but may take 5-10 days to appear on the client\'s statement.'
                    }
                </p>
            </div>
        </CardContent>
    </Card>
);
