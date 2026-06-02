"use client";
import { PermissionNotice } from "@/components/common/PermissionNotice";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetOrderByIdQuery } from "@/lib/feature/adminOrder/adminOrderApi";
import { useGetMeQuery } from "@/lib/feature/auth/authApi";
import { useParams } from "next/navigation";
import { SupportChat } from "../../../../../components/admin/SupportChat";
import { ControlPanel } from "./_components/ControlPanel";
import { InternalNotes } from "./_components/InternalNotes";
import { OrderDetailsHeader } from "./_components/OrderDetailsHeader";
import { OrderInfoSection } from "./_components/OrderInfoSection";

export default function OrderDetailsPage() {
  const params = useParams();
  const id = params.id as string;
  const {
    data: userData,
    isLoading: isMeLoading,
    isFetching: isMeFetching,
  } = useGetMeQuery(undefined);
  const canViewOrders = Boolean(
    userData?.data?.permissions?.orders?.viewAllOrders,
  );
  const isCheckingPermission = isMeLoading || isMeFetching;
  const { data, isLoading } = useGetOrderByIdQuery(id, {
    skip: isCheckingPermission || !canViewOrders,
  });

  if (isCheckingPermission) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-16 w-full" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Skeleton className="h-96 w-full" />
          </div>
          <div className="lg:col-span-1">
            <Skeleton className="h-96 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!canViewOrders) {
    return (
      <PermissionNotice
        title="Order Details Access Restricted"
        description="You do not have permission to view order details. Please contact your administrator."
      />
    );
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-16 w-full" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Skeleton className="h-96 w-full" />
          </div>
          <div className="lg:col-span-1">
            <Skeleton className="h-96 w-full" />
          </div>
        </div>
      </div>
    );
  }

  const order = data?.data;
  const currentUser = userData?.data;

  return (
    <div>
      <div className="space-y-6">
        <OrderDetailsHeader
          status={order?.status || "Pending"}
          orderId={order?.orderId}
          clientName={order?.user?.name}
          clientId={order?.user?.id}
          service={order?.serviceName}
          payment={order?.paymentStatus === "PAID" ? "Paid" : "Unpaid"}
          amount={order?.amount}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 flex flex-col gap-6">
            <OrderInfoSection order={order} />
            <ControlPanel order={order} currentUser={currentUser} />
            <InternalNotes orderId={id} />
          </div>

          <div className="lg:col-span-4 h-[600px] lg:h-[700px] sticky top-24 overflow-hidden">
            {currentUser && (
              <SupportChat
                orderId={order?.orderId || id}
                targetUserId={order?.user?.id}
                currentUser={{
                  id: currentUser.id,
                  name: currentUser.name,
                  role: currentUser.role,
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
