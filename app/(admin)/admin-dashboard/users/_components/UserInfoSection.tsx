"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useDeleteUserMutation } from "@/lib/feature/adminUser/adminUserApi";
import { useGetMeQuery } from "@/lib/feature/auth/authApi";
import { TAdminSingleUser } from "@/lib/types/adminUser";
import { Loader2, Trash2, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export const UserInfoSection = ({ user }: { user: TAdminSingleUser }) => {
  const {
    data: me,
    isLoading: isMeLoading,
    isFetching: isMeFetching,
  } = useGetMeQuery(undefined);
  const [deleteUser, { isLoading: isDeleting }] = useDeleteUserMutation();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const myRole = me?.data?.role?.trim().toUpperCase();
  const isRestrictedRole = myRole === "MANAGER" || myRole === "EMPLOYEE";
  const isSelf = me?.data?.id === user.id;
  const canSuspendUsers = Boolean(me?.data?.permissions?.users?.suspendUsers);
  const isMeReady = Boolean(me?.data) && !isMeLoading && !isMeFetching;
  const canDeleteThisUser = !isMeReady
    ? false
    : isRestrictedRole
      ? !isSelf && canSuspendUsers
      : true;
  const deleteRestrictionReason = !isMeReady
    ? "Checking your permissions..."
    : isRestrictedRole && isSelf
      ? "You cannot delete your own account."
      : isRestrictedRole && !canSuspendUsers
        ? "You do not have permission to delete users."
        : "";

  const handleDelete = async () => {
    if (!isMeReady) {
      toast.error("Please wait. Validating your permissions...");
      setOpen(false);
      return;
    }

    if (isRestrictedRole && isSelf) {
      toast.error("You cannot delete yourself");
      setOpen(false);
      return;
    }

    if (isRestrictedRole && !canSuspendUsers) {
      toast.error("You do not have permission to delete users.");
      setOpen(false);
      return;
    }

    try {
      await deleteUser(user.id).unwrap();
      toast.success("User deleted successfully");
      router.push("/admin-dashboard/users");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to delete user");
    } finally {
      setOpen(false);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      {/* Profile Card */}
      <Card className="md:col-span-2 bg-slate-900 border-dashboard-primary/10 text-white">
        <CardContent className="flex justify-between items-center py-6">
          <div className="flex gap-4">
            <div className="h-16 w-16 rounded-full overflow-hidden bg-slate-800 flex items-center justify-center border-2 border-dashboard-primary/20">
              {user.profilePicture ? (
                <img
                  src={user.profilePicture}
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="text-blue-400 w-8 h-8" />
              )}
            </div>
            <div>
              <h2 className="text-xl font-semibold">{user.name}</h2>
              <p className="text-sm font-normal text-slate-400">{user.email}</p>
              <div className="flex gap-2 items-center mt-2">
                <span
                  className={`text-xs font-normal px-2 py-0.5 rounded capitalize ${
                    user.status.toLowerCase() === "active"
                      ? "bg-green-900/30 text-green-500"
                      : "bg-red-900/30 text-red-500"
                  }`}
                >
                  {user.status}
                </span>
                <span className="text-xs font-normal text-slate-500 italic">
                  ID: {user.id?.slice(-8).toUpperCase()}
                </span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <p className="text-slate-400 font-normal text-sm">Wallet Balance</p>
            <h1 className="text-2xl font-bold text-white">
              ${(user.walletBalance || 0).toFixed(2)}
            </h1>
            <p className="text-xs font-normal text-slate-400 mt-1">
              Total Orders: {user.orders?.length || 0}
            </p>
            <p className="text-xs font-normal text-slate-400">
              Registered: {new Date(user.createdAt).toLocaleDateString()}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Actions Card */}
      <Card className="bg-slate-900 border-dashboard-primary/10 text-white">
        <CardContent className=" flex flex-col gap-3 py-6">
          <p className="text-base font-semibold mb-1 text-white">Actions</p>

          {/* Delete Account Modal */}
          <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger asChild>
              <Button
                variant="destructive"
                className="w-full justify-start gap-2 bg-red-900/15 text-red-500 hover:bg-red-900/40 border-none text-sm font-normal"
                disabled={!canDeleteThisUser}
              >
                <Trash2 size={16} /> Delete Account
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="bg-slate-900 border-slate-800 text-white">
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription className="text-slate-400">
                  This action cannot be undone. This will permanently delete the
                  user account and remove their data from our servers.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700 hover:text-white">
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDelete}
                  className="bg-red-600 text-white hover:bg-red-700 border-none"
                  disabled={isDeleting}
                >
                  {isDeleting ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : null}
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          {deleteRestrictionReason ? (
            <p className="text-xs text-slate-400">{deleteRestrictionReason}</p>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
};
