"use client";

import React, { useState, useMemo } from 'react';
import {
  Search,
  ChevronDown,
  ExternalLink,
  MessageSquare,
  Eye,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useGetMyOrdersQuery } from '@/lib/feature/order/orderApi';
import { Loader, AlertCircle, ShoppingCart } from 'lucide-react';



const OrdersDashboard = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const { data, isLoading, isError } = useGetMyOrdersQuery({ page: currentPage, limit: 10 });
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Statuses');
  const [serviceFilter, setServiceFilter] = useState('All Services');
  const [sortBy, setSortBy] = useState('Newest First');

  const orders = useMemo(() => {
    if (!data?.data) return [];
    return data.data.map((order: any) => ({
      id: order.id, 
      displayId: order.orderId || order.id, 
      type: order.serviceName || order.workflow?.userQuery || 'Custom Service',
      status: order.status.charAt(0).toUpperCase() + order.status.slice(1).toLowerCase().replace('_', ' '),
      messages: order.unreadMessagesCount || 0,
      url: order.workflow?.userQuery || 'No URL provided',
      date: new Date(order.createdAt).toLocaleDateString('en-GB'),
      lastUpdate: order.updatedAt ? new Date(order.updatedAt).toLocaleDateString('en-GB') : 'N/A',
      est: 'TBD',
      timestamp: new Date(order.createdAt).getTime(),
    }));
  }, [data]);

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'In Progress': return 'border-amber-600/50 text-amber-500 bg-amber-600/10';
      case 'Completed': return 'border-emerald-500/50 text-emerald-500 bg-emerald-500/10';
      case 'In Review': return 'border-blue-500/50 text-blue-400 bg-blue-500/10';
      case 'Cancelled': return 'border-rose-500/50 text-rose-500 bg-rose-500/10';
      default: return 'border-slate-500/50 text-slate-400 bg-slate-500/10';
    }
  };

  const filteredOrders = useMemo(() => {
    let result = [...orders];

    // Search logic
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(order =>
        order.displayId?.toLowerCase().includes(term) ||
        order.url.toLowerCase().includes(term) ||
        order.type.toLowerCase().includes(term)
      );
    }

    // Status Filter
    if (statusFilter !== 'All Statuses') {
      result = result.filter(order => order.status === statusFilter);
    }

    // Service Filter
    if (serviceFilter !== 'All Services') {
      result = result.filter(order => order.type === serviceFilter);
    }

    // Sorting
    if (sortBy === 'Newest First') {
      result.sort((a, b) => b.timestamp - a.timestamp);
    } else if (sortBy === 'Oldest First') {
      result.sort((a, b) => a.timestamp - b.timestamp);
    }

    return result;
  }, [orders, searchTerm, statusFilter, serviceFilter, sortBy]);

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="flex items-center gap-4 text-slate-500">
          <Loader className="h-10 w-10 animate-spin text-sky-500" />
          <p className="text-[14px] font-medium">Loading your orders...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20">
          <AlertCircle className="h-10 w-10 text-red-500" />
        </div>
        <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Failed to load orders</h2>
        <p className="text-slate-500 font-medium text-sm">Please try again later.</p>
      </div>
    );
  }

  const serviceTypes: string[] = ['All Services', ...Array.from(new Set(orders.map((o: any) => o.type as string)) as Set<string>)];
  const statuses = ['All Statuses', 'Pending', 'In Progress', 'Completed', 'Cancelled'];

  return (
    <div className="text-slate-300 font-sans">
      <div className="w-full space-y-6">


        {/* Filters Section */}
        <div className="flex justify-between items-end gap-4 mb-6">
          <div className="shrink-0">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              All Orders <span className="text-slate-500 font-medium text-lg ml-1">({data?.meta?.total || 0})</span>
            </h2>
          </div>
          <div className="flex items-end gap-4">
            <div className="w-80 space-y-2">
              <label className="text-xs text-slate-500 font-medium">Order Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600" size={16} />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by Order ID"
                  className="w-full bg-[#0b1120]/50 border border-slate-700 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>
            <div className="w-[180px] space-y-2">
              <label className="text-sm text-slate-500 font-medium">Status</label>
              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full appearance-none bg-[#0b1120]/50 border border-slate-700 rounded-lg py-2 px-3 text-sm focus:outline-none focus:border-blue-500 cursor-pointer"
                >
                  {statuses.map(s => <option key={s}>{s}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none" size={16} />
              </div>
            </div>
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-4 min-h-[500px]">
          <AnimatePresence mode="popLayout">
            {filteredOrders.length > 0 ? filteredOrders.map((order) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                key={order.id}
                className="bg-[#1e293b]/40 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors"
              >
                <div className="flex justify-between items-start">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-white font-bold text-base tracking-tight">{order.displayId}</span>
                      <span className="text-sm text-slate-500 whitespace-nowrap">{order.type}</span>
                      <span className={`text-xs px-2 py-0.5 rounded border font-bold uppercase whitespace-nowrap ${getStatusStyle(order.status)}`}>
                        {order.status}
                      </span>
                      {order.messages > 0 && (
                        <div className="flex items-center gap-1 px-2 py-0.5 rounded border border-blue-500/30 bg-blue-500/10 text-blue-400 text-[10px] font-bold whitespace-nowrap">
                          <MessageSquare size={12} /> {order.messages} new
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 text-blue-400 text-sm hover:underline cursor-pointer group break-all">
                      <ExternalLink size={16} className="text-blue-500/70" />
                      <span>{order.url}</span>
                    </div>

                    <div className="flex gap-4 text-sm">
                      <p><span className="text-slate-500">Submitted:</span> <span className="text-slate-300 font-medium">{order.date}</span></p>
                      <p><span className="text-slate-500">Last Update:</span> <span className="text-slate-300 font-medium">{order.lastUpdate}</span></p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link href={`/user-dashboard/orders/${order.id}`}>
                      <button className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-base font-medium whitespace-nowrap">
                        <Eye size={20} />
                        View Details
                      </button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )) : (
              <div className="flex flex-col items-center justify-center py-20 text-center bg-[#1e293b]/20 border border-slate-800 rounded-xl">
                <div className="w-16 h-16 rounded-2xl bg-slate-800/50 flex items-center justify-center mb-4 border border-slate-700/50">
                  <ShoppingCart className="text-slate-500" size={32} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">No orders found</h3>
                <p className="text-slate-500 text-sm max-w-xs mx-auto">
                  {searchTerm || statusFilter !== 'All Statuses' || serviceFilter !== 'All Services'
                    ? "We couldn't find any orders matching your filters."
                    : "You haven't placed any orders yet. Start by analyzing your reputation."}
                </p>
                {!(searchTerm || statusFilter !== 'All Statuses' || serviceFilter !== 'All Services') && (
                  <Link
                    href="/user-dashboard/reputation-analyze"
                    className="mt-6 inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-white px-6 py-2.5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-sky-500/20"
                  >
                    Create New Order
                  </Link>
                )}
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Pagination UI */}
        {data?.meta && data.meta.totalPage > 1 && (
          <div className="flex items-center justify-center gap-4 py-8">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-slate-800 bg-[#1e293b]/40 text-slate-400 hover:text-white hover:border-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: data.meta.totalPage }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-10 h-10 rounded-lg border font-bold text-sm transition-all ${currentPage === pageNum
                    ? "bg-sky-500 border-sky-500 text-white shadow-lg shadow-sky-500/20"
                    : "border-slate-800 bg-[#1e293b]/40 text-slate-400 hover:text-white hover:border-slate-700"
                    }`}
                >
                  {pageNum}
                </button>
              ))}
            </div>

            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, data.meta.totalPage))}
              disabled={currentPage === data.meta.totalPage}
              className="p-2 rounded-lg border border-slate-800 bg-[#1e293b]/40 text-slate-400 hover:text-white hover:border-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersDashboard;
