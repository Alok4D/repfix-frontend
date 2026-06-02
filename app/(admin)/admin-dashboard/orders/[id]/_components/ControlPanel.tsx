/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useUpdateOrderMutation } from "@/lib/feature/adminOrder/adminOrderApi";
import { TOrder } from "@/lib/types/adminOrders";
import { TWorkflow } from "@/lib/types/adminSingleOrder";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface ControlPanelProps {
  order?: TOrder & { workflow: TWorkflow | null };
  currentUser?: {
    role?: string;
    permissions?: {
      orders?: {
        updateOrderStatus?: boolean;
        cancelOrders?: boolean;
      };
    };
  };
}

const statusMap: Record<string, string> = {
  Pending: "PENDING",
  "In Progress": "IN_PROGRESS",
  Completed: "COMPLETED",
  Cancelled: "CANCELLED",
};

export const ControlPanel = ({ order, currentUser }: ControlPanelProps) => {
  const [updateOrder, { isLoading: isUpdating }] = useUpdateOrderMutation();

  // Mapping API status to Select friendly format
  const currentStatusDisplay =
    order?.status === "PENDING"
      ? "Pending"
      : order?.status === "IN_PROGRESS"
        ? "In Progress"
        : order?.status === "COMPLETED"
          ? "Completed"
          : "Cancelled";

  const { watch, setValue } = useForm({
    defaultValues: {
      status: currentStatusDisplay,
    },
  });
  const router = useRouter();

  const selectedStatus = watch("status");
  const selectedBackendStatus = statusMap[selectedStatus] || selectedStatus;
  const normalizedRole = currentUser?.role?.trim().toUpperCase();
  const isRestrictedRole =
    normalizedRole === "EMPLOYEE" || normalizedRole === "MANAGER";
  const canUpdateOrderStatus = isRestrictedRole
    ? Boolean(currentUser?.permissions?.orders?.updateOrderStatus)
    : true;
  const canCancelOrders = isRestrictedRole
    ? Boolean(currentUser?.permissions?.orders?.cancelOrders)
    : true;
  const isCancellingOrder = selectedBackendStatus === "CANCELLED";
  const lacksPermissionForSelectedAction = isCancellingOrder
    ? !canCancelOrders
    : !canUpdateOrderStatus;
  const isStatusChanged = selectedBackendStatus !== order?.status;
  const isActionDisabled =
    !order?.id || !isStatusChanged || lacksPermissionForSelectedAction || isUpdating;
  const permissionMessage = isRestrictedRole
    ? !canUpdateOrderStatus && !canCancelOrders
      ? "You do not have permission to update or cancel this order."
      : !canUpdateOrderStatus
        ? "You can only cancel orders. Status updates are restricted."
        : !canCancelOrders
          ? "You can update order status, but order cancellation is restricted."
          : ""
    : "";

  const onUpdate = async () => {
    if (!order?.id) return;
    if (!isStatusChanged) {
      toast.info("Please select a different status before updating.");
      return;
    }

    if (isCancellingOrder && !canCancelOrders) {
      toast.error("You do not have permission to cancel orders.");
      return;
    }

    if (!isCancellingOrder && !canUpdateOrderStatus) {
      toast.error("You do not have permission to update order status.");
      return;
    }

    try {
      await updateOrder({
        id: order.id,
        body: { status: selectedBackendStatus },
      }).unwrap();

      toast.success("Order updated successfully!");
      router.push("/admin-dashboard/orders");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to update order");
    }
  };

  return (
    <div className="bg-[#1e293b]/60 border border-slate-700/50 rounded-lg p-6 flex flex-col h-full">
      <h2 className="font-semibold text-white text-sm mb-6">Control Panel</h2>

      <div className="space-y-6">
        {/* Change Status */}
        <div>
          <label className="text-xs text-gray-400 block mb-2 font-medium uppercase tracking-wider">
            Change Status
          </label>
          <Select
            key={currentStatusDisplay}
            onValueChange={(v) => setValue("status", v)}
            defaultValue={currentStatusDisplay}
          >
            <SelectTrigger className="bg-[#0f172a] w-full border-slate-700/50 text-gray-300 h-12! rounded-lg text-sm focus:ring-slate-700 hover:border-dashboard-primary/30 transition-colors">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent className="bg-[#1e293b] border-slate-700 text-gray-200 shadow-2xl">
              <SelectItem
                value="Pending"
                disabled={isRestrictedRole && !canUpdateOrderStatus}
              >
                Pending
              </SelectItem>
              <SelectItem
                value="In Progress"
                disabled={isRestrictedRole && !canUpdateOrderStatus}
              >
                In Progress
              </SelectItem>
              <SelectItem
                value="Completed"
                disabled={isRestrictedRole && !canUpdateOrderStatus}
              >
                Completed
              </SelectItem>
              <SelectItem
                value="Cancelled"
                disabled={isRestrictedRole && !canCancelOrders}
              >
                Cancelled
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Assigned Employee */}
        {/* <div>
                    <label className="text-xs text-gray-400 block mb-2">Assigned Employee</label>
                    <Select onValueChange={(v) => setValue("employee", v)} defaultValue="Unassigned">
                        <SelectTrigger className="bg-[#0f172a] w-full border-slate-700/50 text-gray-300 h-12! rounded-lg text-sm focus:ring-slate-700">
                            <SelectValue placeholder="Employee" />
                        </SelectTrigger>
                        <SelectContent className="bg-[#1e293b] border-slate-700 text-gray-200">
                            <SelectItem value="Unassigned">Unassigned</SelectItem>
                            <SelectItem value="Mike Brown">Mike Brown</SelectItem>
                            <SelectItem value="Sarah Mitchell">Sarah Mitchell</SelectItem>
                            <SelectItem value="John Smith">John Smith</SelectItem>
                        </SelectContent>
                    </Select>
                </div> */}

        <div className="space-y-3 pt-2">
          {/* Update Order */}
          <Button
            onClick={onUpdate}
            disabled={isActionDisabled}
            className="w-full bg-[#3b82f6] hover:bg-blue-600 text-white h-11 rounded-lg font-medium transition-colors"
          >
            {isUpdating ? "Updating..." : "Update Order"}
          </Button>
          {permissionMessage ? (
            <p className="text-xs text-slate-400">{permissionMessage}</p>
          ) : null}
        </div>
      </div>
    </div>
  );
};
