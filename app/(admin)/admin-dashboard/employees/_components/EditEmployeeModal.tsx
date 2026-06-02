/* eslint-disable react-hooks/static-components */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  useGetEmployeeByIdQuery,
  useUpdateEmployeeMutation,
} from "@/lib/feature/employee/employeeApi";
import {
  ChevronDown,
  ChevronUp,
  CreditCard,
  Mail,
  ShieldCheck,
  ShoppingCart,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  permissions?: any;
}

interface EditEmployeeModalProps {
  employee: Employee;
  isOpen: boolean;
  onClose: () => void;
}

export const EditEmployeeModal = ({
  employee,
  isOpen,
  onClose,
}: EditEmployeeModalProps) => {
  const { data: fullEmployeeData } = useGetEmployeeByIdQuery(employee.id, {
    skip: !isOpen,
  });
  const [updateEmployee, { isLoading: isSaving }] = useUpdateEmployeeMutation();

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "",
    status: "",
    permissions: {
      users: {
        viewUsers: false,
        suspendUsers: false,
        // editUsers: false
      },
      orders: {
        viewAllOrders: false,
        updateOrderStatus: false,
        // assignOrders: false,
        cancelOrders: false,
      },
      payments: {
        viewTransactions: false,
        refundPayments: false,
        // adjustWallet: false,
      },
    },
  });

  const [expandedSection, setExpandedSection] = useState<string | null>(
    "users",
  );

  useEffect(() => {
    if (fullEmployeeData?.data) {
      const emp = fullEmployeeData.data;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setForm({
        name: emp.name,
        email: emp.email,
        role: emp.role,
        status: emp.status,
        permissions: emp.permissions || {
          users: {
            viewUsers: false,
            suspendUsers: false,
            // editUsers: false
          },
          orders: {
            viewAllOrders: false,
            updateOrderStatus: false,
            // assignOrders: false,
            cancelOrders: false,
          },
          payments: {
            viewTransactions: false,
            refundPayments: false,
            // adjustWallet: false,
          },
        },
      });
    }
  }, [fullEmployeeData]);

  const handlePermissionChange = (
    category: string,
    field: string,
    value: boolean,
  ) => {
    setForm((prev) => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [category]: {
          ...(prev.permissions as any)[category],
          [field]: value,
        },
      },
    }));
  };

  const handleSave = async () => {
    try {
      const payload = {
        name: form.name,
        email: form.email,
        role: form.role,
        status: form.status,
        permissions: form.permissions,
      };
      await updateEmployee({ id: employee.id, payload }).unwrap();
      toast.success("Employee updated successfully");
      onClose();
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to update employee");
    }
  };

  const PermissionSection = ({
    id,
    title,
    icon: Icon,
    fields,
  }: {
    id: string;
    title: string;
    icon: any;
    fields: { label: string; key: string }[];
  }) => (
    <div className="border border-white/5 rounded-xl overflow-hidden bg-[#0f172a]/30 mb-3">
      <button
        onClick={() => setExpandedSection(expandedSection === id ? null : id)}
        className="w-full px-5 py-3.5 flex items-center justify-between hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
            <Icon className="h-4 w-4" />
          </div>
          <span className="font-medium text-sm text-gray-200">{title}</span>
        </div>
        {expandedSection === id ? (
          <ChevronUp className="h-4 w-4 text-gray-500" />
        ) : (
          <ChevronDown className="h-4 w-4 text-gray-500" />
        )}
      </button>

      {expandedSection === id && (
        <div className="px-5 pb-4 pt-1 space-y-3 divide-y divide-white/5">
          {fields.map((field) => (
            <div
              key={field.key}
              className="flex items-center justify-between pt-3"
            >
              <span className="text-xs text-gray-400">{field.label}</span>
              <Switch
                checked={(form.permissions as any)[id][field.key]}
                onCheckedChange={(val) =>
                  handlePermissionChange(id, field.key, val)
                }
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="bg-[#1e293b] border-white/10 text-white max-w-2xl rounded-2xl p-0 overflow-hidden flex flex-col max-h-[95vh]">
        <DialogHeader className="px-8 pt-8 pb-5 shrink-0 border-b border-white/5">
          <DialogTitle className="text-xl font-semibold">
            Edit Employee Profile
          </DialogTitle>
          <p className="text-sm text-gray-400 mt-1.5">
            Manage details and specific access permissions.
          </p>
        </DialogHeader>

        <div className="flex flex-col gap-6 px-8 py-6 overflow-y-auto flex-1 custom-scrollbar">
          {/* Basic Info Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                Full Name
              </label>
              <div className="flex items-center h-11 rounded-lg border border-white/10 bg-[#0f172a]/50 focus-within:border-[#319EF6] transition-all">
                <User className="ml-3 h-4 w-4 text-gray-500" />
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="flex-1 h-full bg-transparent text-gray-200 text-sm outline-none px-3"
                />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                Email Address
              </label>
              <div className="flex items-center h-11 rounded-lg border border-white/10 bg-[#0f172a]/50 focus-within:border-[#319EF6] transition-all">
                <Mail className="ml-3 h-4 w-4 text-gray-500" />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="flex-1 h-full bg-transparent text-gray-200 text-sm outline-none px-3"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                Role
              </label>
              <Select
                value={form.role}
                onValueChange={(val) =>
                  setForm((prev) => ({ ...prev, role: val }))
                }
              >
                <SelectTrigger className="bg-[#0f172a]/50 border-white/10 text-gray-300 h-11 rounded-lg">
                  <SelectValue placeholder="Select Role" />
                </SelectTrigger>
                <SelectContent className="bg-[#1e293b] border-white/10 text-gray-300">
                  {/* <SelectItem value="SUPER_ADMIN">Super Admin</SelectItem>
                  <SelectItem value="ADMIN">Admin</SelectItem> */}
                  <SelectItem value="MANAGER">Manager</SelectItem>
                  <SelectItem value="EMPLOYEE">Employee</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                Status
              </label>
              <Select
                value={form.status}
                onValueChange={(val) =>
                  setForm((prev) => ({ ...prev, status: val }))
                }
              >
                <SelectTrigger className="bg-[#0f172a]/50 border-white/10 text-gray-300 h-11 rounded-lg">
                  <SelectValue placeholder="Select Status" />
                </SelectTrigger>
                <SelectContent className="bg-[#1e293b] border-white/10 text-gray-300">
                  <SelectItem value="ACTIVE">Active</SelectItem>
                  <SelectItem value="INACTIVE">Inactive</SelectItem>
                  <SelectItem value="SUSPENDED">Suspended</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Permissions Section */}
          <div className="space-y-4 pt-2">
            <label className="text-xs font-medium text-gray-400 uppercase tracking-wider block">
              Access Permissions
            </label>

            <PermissionSection
              id="users"
              title="User Management"
              icon={ShieldCheck}
              fields={[
                { label: "View Users List", key: "viewUsers" },
                { label: "Suspend Users", key: "suspendUsers" },
                // { label: "Edit User Profiles", key: "editUsers" },
              ]}
            />

            <PermissionSection
              id="orders"
              title="Order Operations"
              icon={ShoppingCart}
              fields={[
                { label: "View All Orders", key: "viewAllOrders" },
                { label: "Update Order Status", key: "updateOrderStatus" },
                // { label: "Assign Orders", key: "assignOrders" },
                { label: "Cancel Orders", key: "cancelOrders" },
              ]}
            />

            <PermissionSection
              id="payments"
              title="Financial Controls"
              icon={CreditCard}
              fields={[
                { label: "View Transactions", key: "viewTransactions" },
                { label: "Process Refunds", key: "refundPayments" },
                // { label: "Adjust Wallet Balance", key: "adjustWallet" },
              ]}
            />
          </div>
        </div>

        <DialogFooter className="px-8 py-5 border-t border-white/10 bg-[#1e293b] flex flex-row justify-end gap-3 shrink-0">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isSaving}
            className="bg-transparent border-white/10 text-gray-300 hover:bg-white/5 h-11 px-6"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={isSaving}
            className="bg-[#319EF6] hover:bg-[#319EF6]/90 text-white h-11 px-8"
          >
            {isSaving ? "Updating..." : "Save Changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
