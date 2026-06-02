"use client";

import React, { useState, useMemo } from "react";
import { ArrowLeft, Edit, Lock, Ban, User, Mail, Loader, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { EditEmployeeModal } from "../_components/EditEmployeeModal";
import { useGetEmployeeByIdQuery, useDeleteEmployeeMutation } from "@/lib/feature/employee/employeeApi";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const formatDate = (dateString: string) => {
    try {
        const date = new Date(dateString);
        return date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric"
        });
    } catch (e) {
        return dateString;
    }
};

export default function EmployeeDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter();
    const { id } = React.use(params);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

    const { data: apiResponse, isLoading, isError } = useGetEmployeeByIdQuery(id);
    const [deleteEmployee, { isLoading: isDeleting }] = useDeleteEmployeeMutation();

    const handleDelete = async () => {
        try {
            await deleteEmployee(id).unwrap();
            toast.success("Employee deleted successfully");
            router.replace("/admin-dashboard/employees");
        } catch (error: any) {
            toast.error(error?.data?.message || "Failed to delete employee");
        } finally {
            setIsDeleteDialogOpen(false);
        }
    };

    const employee = useMemo(() => {
        if (!apiResponse?.data) return null;
        const emp = apiResponse.data;
        return {
            id: emp.id,
            name: emp.name,
            email: emp.email,
            role: emp.role.charAt(0).toUpperCase() + emp.role.slice(1).toLowerCase().replace("_", " "),
            status: emp.status.charAt(0).toUpperCase() + emp.status.slice(1).toLowerCase(),
            joined: formatDate(emp.createdAt),
            profilePicture: emp.profilePicture,
        };
    }, [apiResponse]);

    const assignedOrders = apiResponse?.data?.orders || [];
    const recentActivity = apiResponse?.data?.activityLogs || [];

    const getStatusBadgeStyles = (status: string) => {
        if (status === "Active") return "text-emerald-500";
        if (status === "Inactive") return "text-gray-400";
        if (status === "Suspended") return "text-red-500";
        return "text-gray-400";
    };

    const getOrderDetailsStatusStyles = (status: string) => {
        if (status === "In Progress") return "bg-blue-500/10 text-[#319EF6]";
        if (status === "Completed") return "bg-emerald-500/10 text-emerald-500";
        if (status === "Pending") return "bg-orange-500/10 text-orange-500";
        return "bg-gray-500/10 text-gray-400";
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <Loader className="h-8 w-8 text-[#319EF6] animate-spin" />
            </div>
        );
    }

    if (isError || !employee) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] text-gray-400">
                <p>Failed to load employee details.</p>
                <button onClick={() => router.back()} className="mt-4 text-[#319EF6] hover:underline">
                    Back to Employees
                </button>
            </div>
        );
    }

    return (
        <div className="w-full">
            <button
                onClick={() => router.back()}
                className="flex items-center gap-2 text-[#319EF6] hover:text-blue-400 font-medium mb-8 cursor-pointer"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to Employees
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <div className="lg:col-span-3 bg-[#1e293b]/20 border border-white/5 rounded-xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div className="flex items-center gap-5 min-w-0">
                        <div className="bg-[#1e293b]/60 h-20 w-20 shrink-0 rounded-full flex items-center justify-center border border-white/5 overflow-hidden">
                            {employee.profilePicture ? (
                                <img src={employee.profilePicture} alt={employee.name} className="w-full h-full object-cover" />
                            ) : (
                                <User className="h-8 w-8 text-[#319EF6]" />
                            )}
                        </div>
                        <div className="flex flex-col gap-1 min-w-0">
                            <h2 className="text-xl font-semibold text-white">{employee.name}</h2>
                            <p className="text-gray-400 flex items-center gap-2 text-sm">
                                <Mail className="h-4 w-4 shrink-0" /> {employee.email}
                            </p>
                            <div className="flex flex-wrap items-center gap-2 pt-1">
                                <span className="inline-flex items-center px-3 py-1 bg-[#1e293b] rounded-full text-sm text-gray-300 border border-white/5 whitespace-nowrap">
                                    <span className="w-2 h-2 rounded-full bg-gray-500 inline-block mr-2 ring-2 ring-[#0f172a]"></span>
                                    {employee.role}
                                </span>
                                <span className={`text-sm font-medium whitespace-nowrap ${getStatusBadgeStyles(employee.status)}`}>
                                    {employee.status}
                                </span>
                                <span className="text-sm text-gray-500 flex items-center gap-1 whitespace-nowrap">
                                    <span className="w-1 h-1 bg-gray-600 rounded-full inline-block mx-1"></span>
                                    Joined {employee.joined}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3 w-full md:w-auto">
                        <Button
                            onClick={() => setIsEditModalOpen(true)}
                            variant="outline"
                            className="bg-transparent border-white/10 text-gray-300 hover:bg-white/5 justify-start h-11"
                        >
                            <Edit className="h-4 w-4 mr-2" />
                            Edit Profile & Role
                        </Button>

                        <Button
                            variant="outline"
                            onClick={() => setIsDeleteDialogOpen(true)}
                            disabled={isDeleting}
                            className="bg-red-500/5 hover:bg-red-500/10 border-red-500/20 text-red-500 hover:text-red-400 justify-start h-11"
                        >
                            <Ban className="h-4 w-4 mr-2" />
                            Suspend Account
                        </Button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-[#1e293b]/20 border border-white/5 rounded-xl overflow-hidden">
                    <div className="p-5 border-b border-white/5 bg-[#1e293b]/40 flex justify-between items-center">
                        <h3 className="font-semibold text-[#319EF6] flex items-center gap-2">
                            <span className="w-4 h-4 rounded-sm border-[1.5px] border-[#319EF6] flex items-center justify-center opacity-80">
                                <span className="w-2 h-[1px] bg-[#319EF6]"></span>
                            </span>
                            Assigned Orders
                        </h3>
                        <span className="bg-[#1e293b] text-gray-300 text-xs px-2.5 py-1 rounded-full">{assignedOrders.length}</span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-[#1e293b]/20 border-b border-white/5">
                                <tr>
                                    <th className="py-4 px-5 font-medium text-gray-300 w-[120px]">Order ID</th>
                                    <th className="py-4 px-5 font-medium text-gray-300 w-1/3">Client</th>
                                    <th className="py-4 px-5 font-medium text-gray-300">Status</th>
                                    <th className="py-4 px-5 font-medium text-gray-300 text-right">Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {assignedOrders.map((order, i) => (
                                    <tr key={i} className="border-b border-white/5 hover:bg-white/5 text-gray-400">
                                        <td className="py-4 px-5 text-[#319EF6] cursor-pointer hover:underline">{order.id}</td>
                                        <td className="py-4 px-5 text-gray-300">{order.client}</td>
                                        <td className="py-4 px-5">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-medium border border-transparent ${getOrderDetailsStatusStyles(order.status)}`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="py-4 px-5 text-right">{order.date}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="bg-[#1e293b]/20 border border-white/5 rounded-xl overflow-hidden">
                    <div className="p-5 border-b border-white/5 bg-[#1e293b]/40">
                        <h3 className="font-semibold text-[#319EF6] flex items-center gap-2">
                            <span className="relative flex h-4 w-4">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#319EF6] opacity-20"></span>
                                <span className="relative inline-flex rounded-full h-4 w-4 border-2 border-[#319EF6]/50">
                                    <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[2px] w-[5px] bg-[#319EF6] rounded-sm transform origin-left -rotate-45"></span>
                                    <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[2px] w-[5px] bg-[#319EF6] rounded-sm transform origin-left -rotate-90"></span>
                                </span>
                            </span>
                            Recent Activity
                        </h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-[#1e293b]/20 border-b border-white/5">
                                <tr>
                                    <th className="py-4 px-5 font-medium text-gray-300 w-1/3">Timestamp</th>
                                    <th className="py-4 px-5 font-medium text-gray-300 w-1/3">Action</th>
                                    <th className="py-4 px-5 font-medium text-gray-300">Entity</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentActivity.map((activity, i) => (
                                    <tr key={i} className="border-b border-white/5 hover:bg-white/5 text-gray-400">
                                        <td className="py-4 px-5 text-[#319EF6]">{activity.timestamp}</td>
                                        <td className="py-4 px-5 text-gray-200">{activity.action}</td>
                                        <td className="py-4 px-5">{activity.entity}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <EditEmployeeModal
                employee={employee}
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
            />

            <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                <AlertDialogContent className="bg-[#1e293b] border-white/10 text-white">
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription className="text-gray-400">
                            This action cannot be undone. This will permanently delete the employee
                            account for <span className="text-white font-medium">{employee.name}</span> and remove their data from our servers.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel className="bg-transparent border-white/10 text-gray-300 hover:bg-white/5">
                            Cancel
                        </AlertDialogCancel>
                        <Button
                            onClick={handleDelete}
                            disabled={isDeleting}
                            className="bg-red-500 hover:bg-red-600 text-white h-10 px-4 py-2"
                        >
                            {isDeleting ? "Deleting..." : "Delete Employee"}
                        </Button>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}


