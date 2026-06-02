import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { TAdminUserOrder } from "@/lib/types/adminUser";
import Link from "next/link";

export const OrderHistory = ({ orders }: { orders: TAdminUserOrder[] }) => (
    <div className="bg-slate-900 border border-dashboard-primary/10 rounded-lg overflow-hidden mb-6 p-4">
        <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-2xl text-white">Order History</h3>
            <Badge variant="secondary" className="bg-blue-900/40 text-blue-400 text-base font-semibold">{orders?.length || 0}</Badge>
        </div>
        <Table>
            <TableHeader className="bg-slate-800/50">
                <TableRow className="border-slate-800 hover:bg-transparent">
                    <TableHead className="text-base font-normal text-white">Order ID</TableHead>
                    <TableHead className="text-base font-normal text-white">Service</TableHead>
                    <TableHead className="text-base font-normal text-white">Status</TableHead>
                    <TableHead className="text-base font-normal text-white">Payment</TableHead>
                    <TableHead className="text-base font-normal text-white">Created Date</TableHead>
                    <TableHead className="text-right text-base font-normal text-white">Action</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {orders?.length > 0 ? (
                    orders.map((order) => (
                        <TableRow key={order.id} className="border-slate-800 hover:bg-slate-800/30 text-white">
                            <TableCell className="text-dashboard-primary font-base text-base">{order.orderId}</TableCell>
                            <TableCell className="text-base font-normal text-white">{order.serviceName}</TableCell>
                            <TableCell>
                                <span className={`px-2 py-1 rounded font-normal text-xs capitalize ${
                                    order.status === 'PENDING' ? 'bg-[#FF9D00]/5 text-[#FF9D00]' : 
                                    order.status === 'CANCELLED' ? 'bg-[#C63A39]/5 text-[#C63A39]' : 
                                    'bg-[#00CD8F]/5 text-[#00CD8F]'
                                }`}>
                                    {order.status}
                                </span>
                            </TableCell>
                            <TableCell>
                                <span className={`rounded-full px-3 py-1 capitalize ${
                                    order.paymentStatus === 'PAID' ? 'text-[#00CD8F] bg-[#00CD8F]/5' : 'text-[#C63A39] bg-[#C63A39]/5'
                                }`}>
                                    {order.paymentStatus}
                                </span>
                            </TableCell>
                            <TableCell className="text-white text-base font-normal">
                                {new Date(order.createdAt).toLocaleDateString('en-US', {
                                    month: 'short',
                                    day: 'numeric',
                                    year: 'numeric'
                                })}
                            </TableCell>
                           <Link href={`/admin-dashboard/orders/${order.id}`}>
                            <TableCell className="text-right text-dashboard-primary cursor-pointer text-base font-normal">View</TableCell>
                           </Link>
                        </TableRow>
                    ))
                ) : (
                    <TableRow>
                        <TableCell colSpan={6} className="text-center py-10 text-slate-500">No orders found.</TableCell>
                    </TableRow>
                )}
            </TableBody>
        </Table>
    </div>
);