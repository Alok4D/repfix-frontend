"use client";

import {
  Wallet,
  ClipboardList,
  CheckCircle,
  AlertCircle,
  ShoppingBag,
  Clock,
  ChevronRight,
} from 'lucide-react';
import Link from 'next/link';
import { useGetDashboardAnalyticsQuery } from '@/lib/feature/dashboard/dashboardApi';
import { Skeleton } from '@/components/ui/skeleton';

const DashboardOverview = () => {
  const { data: analyticsData, isLoading } = useGetDashboardAnalyticsQuery();
  const analytics = analyticsData?.data;

  if (isLoading) {
    return (
      <div className="w-full space-y-8 p-6 md:p-10">
        <div className="space-y-4">
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-4 w-96" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-32 w-full rounded-xl" />
          ))}
        </div>
        <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 lg:col-span-7"><Skeleton className="h-[400px] w-full" /></div>
            <div className="col-span-12 lg:col-span-5"><Skeleton className="h-[400px] w-full" /></div>
        </div>
      </div>
    );
  }

  const stats = [
    { 
      label: 'Total Spent', 
      value: `$${analytics?.totalBalance?.toFixed(2) || '0.00'}`, 
      sub: analytics?.recentPayments?.[0] ? `Last: ${new Date(analytics.recentPayments[0].createdAt).toLocaleDateString()}` : 'No recent transactions', 
      icon: <Wallet size={20} />, 
      color: 'text-amber-500', 
      bg: 'bg-amber-500/10' 
    },
    { 
      label: 'Active Orders', 
      value: analytics?.activeOrders?.toString() || '0', 
      sub: `${analytics?.pendingOrders || 0} Pending, ${analytics?.inProgressOrders || 0} In Progress`, 
      icon: <ClipboardList size={20} />, 
      color: 'text-blue-500', 
      bg: 'bg-blue-500/10' 
    },
    { 
      label: 'Completed Orders', 
      value: analytics?.completedOrders?.toString() || '0', 
      sub: 'Total successful completions', 
      icon: <CheckCircle size={20} />, 
      color: 'text-emerald-500', 
      bg: 'bg-emerald-500/10' 
    },
    { 
      label: 'Cancelled Orders', 
      value: analytics?.cancelledOrders?.toString() || '0', 
      sub: 'Total cancelled orders', 
      icon: <AlertCircle size={20} />, 
      color: 'text-rose-500', 
      bg: 'bg-rose-500/10' 
    },
  ];

  return (
    <div className="text-slate-300 font-sans">
      <div className="w-full space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Dashboard Overview</h1>
          <p className="text-slate-400">Operational command center for your reputation management account</p>
        </div>

        {/* Top Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="bg-[#1e293b]/30 border border-slate-800 rounded-xl p-6 flex flex-col justify-between">
              <div className="flex justify-between items-start mb-4">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-slate-400">{stat.label}</p>
                  <p className="text-xl md:text-2xl font-bold text-white tracking-tight">{stat.value}</p>
                  <p className="text-[10px] text-slate-500 font-medium">{stat.sub}</p>
                </div>
                <div className={`p-2 rounded-lg ${stat.bg} ${stat.color} border border-current/20`}>
                  {stat.icon}
                </div>
              </div>

            </div>
          ))}
        </div>

        <div className="grid grid-cols-12 gap-8">
          {/* Recent Orders Column */}
          <div className="col-span-12 lg:col-span-12 bg-[#1e293b]/30 border border-slate-800 rounded-xl p-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold text-white">Recent Activity</h2>
              <Link href="/user-dashboard/orders" className="text-blue-400 text-xs font-bold hover:underline flex items-center gap-1 uppercase tracking-wider">
                View All Orders
              </Link>
            </div>
            
            <div className="space-y-4">
              {analytics?.recentOrders?.length ? analytics.recentOrders.map((order: any) => (
                <div key={order.id} className="flex flex-wrap items-center justify-between p-4 border border-slate-800/50 hover:bg-slate-800/20 rounded-xl transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500 border border-blue-500/20">
                      <ShoppingBag size={18} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">#{order.orderId} - {order.serviceName}</h3>
                      <div className="flex items-center gap-3 mt-1">
                         <p className="text-[10px] text-slate-500 font-medium flex items-center gap-1.5 uppercase tracking-tighter">
                            <Clock size={10} /> {new Date(order.createdAt).toLocaleDateString()}
                         </p>
                         <span className={`px-1.5 py-0.5 rounded border text-[8px] font-black uppercase ${
                             order.status === 'COMPLETED' ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-500' :
                             order.status === 'IN_PROGRESS' ? 'border-blue-500/30 bg-blue-500/10 text-blue-500' :
                             'border-slate-500/30 bg-slate-500/10 text-slate-500'
                         }`}>
                            {order.status.replace('_', ' ')}
                         </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-white">${order.amount}</p>
                    <Link href={`/user-dashboard/orders/${order.id}`} className="text-[10px] text-blue-400 font-bold hover:underline">Details</Link>
                  </div>
                </div>
              )) : (
                <div className="text-center py-10 opacity-40">
                    <ClipboardList size={32} className="mx-auto mb-4" />
                    <p className="text-sm font-medium">No recent orders found</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions Row */}
        <div className="bg-[#1e293b]/30 border border-slate-800 rounded-xl p-8">
          <h2 className="text-lg font-bold text-white mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Contact Support', desc: 'Get technical help with your orders', link: '/user-dashboard/help-support' },
              { title: 'Update Profile', desc: 'Manage your contact information', link: '/user-dashboard/settings' },
              { title: 'View Analytics', desc: 'Full reputation metrics and trends', link: '/user-dashboard/reputation-analyze' },
            ].map((action, i) => (
              <Link key={i} href={action.link} className="flex items-center justify-between p-6 bg-[#0f172a] border border-slate-800 rounded-xl hover:border-blue-500/30 transition-all group">
                <div>
                  <h3 className="text-white font-bold mb-1 group-hover:text-blue-400 transition-colors">{action.title}</h3>
                  <p className="text-xs text-slate-500">{action.desc}</p>
                </div>
                <ChevronRight size={18} className="text-slate-700 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;