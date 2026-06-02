import Link from 'next/link';
import { ArrowLeft, Clock } from 'lucide-react';

const ServiceDetail = () => {
    const sections = [
        {
            title: "What This Service Covers",
            items: [
                "Negative news articles on recognized publications",
                "Blog posts containing defamatory content",
                "Press releases with false information",
                "Outdated articles affecting current reputation",
                "Articles violating privacy or copyright"
            ]
        },
        {
            title: "When This Service Works Best",
            items: [
                "Content contains factual inaccuracies",
                "Article violates website's terms of service",
                "Content is defamatory or libelous",
                "Publisher is responsive to removal requests",
                "Legal basis exists for removal"
            ]
        },
        {
            title: "Limitations & Disclaimers",
            items: [
                "Cannot guarantee removal from all sources",
                "Timeline depends on publisher responsiveness",
                "Some content may only be de-indexed, not deleted",
                "Public records and official documents typically cannot be removed",
                "Archived versions may persist on third-party sites"
            ]
        }
    ];

    return (
        <div className="text-slate-300 font-sans">
            <div className="w-full">
                {/* Back Button & Title */}
                <div className="mb-8">
                    <button className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm mb-4">
                        <ArrowLeft size={16} /> Back
                    </button>
                    <h1 className="text-2xl md:text-4xl font-bold text-white mb-2">Article Removal</h1>
                    <p className="text-slate-400">Professional removal of negative articles, blog posts, and press releases</p>
                </div>

                <div className="grid grid-cols-12 gap-8">
                    {/* Main Content Column */}
                    <div className="col-span-8 space-y-6">

                        {/* Overview Card */}
                        <div className="bg-[#1e293b]/30 border border-slate-800 rounded-xl p-8">
                            <h2 className="text-lg font-bold text-white mb-4 uppercase tracking-wider text-[11px] text-slate-500">Overview</h2>
                            <p className="text-slate-300 leading-relaxed mb-8">
                                Our Article Removal service helps individuals and businesses remove harmful, defamatory, or outdated articles from news websites, blogs, and online publications. We work directly with publishers, leverage legal frameworks, and utilize de-indexing strategies to achieve content removal.
                            </p>
                            <div className="flex gap-12">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-blue-500/10 border border-blue-500/20 rounded-lg text-blue-400">
                                        <Clock size={20} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Estimated Delivery</p>
                                        <p className="text-slate-200 font-bold">7-14 business days</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-blue-500/10 border border-blue-500/20 rounded-lg text-blue-400">
                                        <Clock size={20} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Estimated Delivery</p>
                                        <p className="text-slate-200 font-bold">7-14 business days</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Information Sections */}
                        {sections.map((section, idx) => (
                            <div key={idx} className="bg-[#1e293b]/30 border border-slate-800 rounded-xl p-8">
                                <h3 className="text-white font-bold mb-6">{section.title}</h3>
                                <ul className="space-y-4">
                                    {section.items.map((item, i) => (
                                        <li key={i} className="flex items-start gap-3 text-sm text-slate-400">
                                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}

                        {/* Requirements Box */}
                        <div className="bg-[#1e293b]/30 border border-slate-800 rounded-xl p-8">
                            <h3 className="text-white font-bold mb-2">What Information We Need From You</h3>
                            <p className="text-sm text-slate-500 mb-6 font-medium">To process your order effectively, please prepare the following information:</p>
                            <ul className="space-y-4">
                                {[
                                    "Complete URL of the article",
                                    "Reason for removal request",
                                    "Supporting evidence or documentation",
                                    "Legal basis for removal (if applicable)",
                                    "Any previous communication with the publisher"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-sm text-slate-400">
                                        <div className="w-1.5 h-1.5 rounded-full bg-slate-600 mt-1.5 shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Sticky Sidebar */}
                    <div className="col-span-4">
                        <div className="sticky top-8 bg-[#1e293b]/30 border border-slate-800 rounded-xl p-8 shadow-2xl">
                            <h2 className="text-2xl font-bold text-white mb-6">Order Summary</h2>

                            <div className="space-y-6">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Service</p>
                                    <p className="text-slate-200 font-medium">Article Removal</p>
                                </div>

                                <div className="flex justify-between items-end">
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Price</p>
                                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Estimated Delivery</p>
                                        <p className="text-slate-200 text-xs">7-14 business days</p>
                                    </div>
                                    <span className="text-3xl md:text-4xl font-bold text-blue-500 tracking-tight">$299</span>
                                </div>
                                <Link href="/user-dashboard/marketplace/article-removal" className="block w-full">
                                    <button className="w-full bg-[#3b82f6] hover:bg-blue-600 text-white py-4 rounded-xl font-bold transition-all shadow-lg shadow-blue-500/20 active:scale-[0.98]">
                                        Order This Service
                                    </button>
                                </Link>

                                <p className="text-[10px] text-center text-slate-500 italic">
                                    Payment will be deducted from your wallet balance
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServiceDetail;