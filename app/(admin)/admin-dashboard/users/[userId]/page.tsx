"use client";

import { useGetAdminSingleUserQuery } from "@/lib/feature/adminUser/adminUserApi";
import { UserInfoSection } from "../_components/UserInfoSection";
import { OrderHistory } from "../_components/OrderHistory";
import UserProfileHeader from "../_components/UserProfileHeader";
import { WalletLedger } from "../_components/WalletLedger";
import { useParams } from "next/navigation";
import { Loader } from "lucide-react";
import { useGetMeQuery } from "@/lib/feature/auth/authApi";
import { PermissionNotice } from "@/components/common/PermissionNotice";

export default function UserProfilePage() {
    const params = useParams();
    const userId = params.userId as string;
    const { data: meData, isLoading: isMeLoading, isFetching: isMeFetching } = useGetMeQuery(undefined);
    const canViewUsers = Boolean(meData?.data?.permissions?.users?.viewUsers);
    const isCheckingPermission = isMeLoading || isMeFetching;

    const { data: response, isLoading, isError } = useGetAdminSingleUserQuery(userId, {
        skip: isCheckingPermission || !canViewUsers,
    });

    if (isCheckingPermission) {
        return (
            <div className="h-[60vh] flex items-center justify-center">
                <Loader className="h-10 w-10 text-primary animate-spin" />
            </div>
        );
    }

    if (!canViewUsers) {
        return (
            <PermissionNotice
                title="User Details Access Restricted"
                description="You do not have permission to view user details. Please contact your administrator."
            />
        );
    }

    if (isLoading) {
        return (
            <div className="h-[60vh] flex items-center justify-center">
                <Loader className="h-10 w-10 text-primary animate-spin" />
            </div>
        );
    }

    if (isError || !response?.success) {
        return (
            <div className="h-[60vh] flex items-center justify-center text-white">
                <p>Failed to load user profile.</p>
            </div>
        );
    }

    const userData = response.data;

    return (
        <div className="w-full">
            <UserProfileHeader name={userData.name} />

            <UserInfoSection user={userData} />

            <OrderHistory orders={userData.orders} />

            <WalletLedger ledger={userData.walletLedger} />
        </div>
    );
}
