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
import { useCreateEmployeeMutation } from "@/lib/feature/employee/employeeApi";
import { Key, Mail, User } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface CreateEmployeeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateEmployeeModal = ({
  isOpen,
  onClose,
}: CreateEmployeeModalProps) => {
  const [createEmployee, { isLoading: isSaving }] = useCreateEmployeeMutation();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    status: "Active",
  });

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleCreate = async () => {
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.password.trim() ||
      !form.role
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    try {
      const payload = {
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role.toUpperCase(),
        status: form.status.toUpperCase(),
      };

      await createEmployee(payload).unwrap();
      toast.success("Employee created successfully!");
      setForm({
        name: "",
        email: "",
        password: "",
        role: "",
        status: "Active",
      });
      onClose();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to create employee.");
    }
  };

  const handleClose = () => {
    setForm({ name: "", email: "", password: "", role: "", status: "Active" });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="bg-[#1e293b] border-white/10 text-white max-w-2xl rounded-2xl p-0 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <DialogHeader className="px-8 pt-8 pb-5 shrink-0 border-b border-white/5">
          <DialogTitle className="text-xl font-semibold">
            Create Employee
          </DialogTitle>
          <p className="text-sm text-gray-400 mt-1.5">
            Add a new employee and assign their role.
          </p>
        </DialogHeader>

        {/* Body */}
        <div className="flex flex-col gap-5 px-8 py-6 overflow-y-auto flex-1">
          {/* Full Name */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-300">
              Full Name *
            </label>
            <div className="flex items-center h-11 rounded-md border border-white/10 bg-[#0f172a]/50 overflow-hidden focus-within:border-[#319EF6] transition-colors">
              <span className="flex items-center justify-center pl-3.5 pr-2.5 shrink-0">
                <User className="h-4 w-4 text-gray-500" />
              </span>
              <input
                type="text"
                placeholder="Enter full name"
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                className="flex-1 h-full bg-transparent text-gray-200 text-sm placeholder:text-gray-600 outline-none pr-3"
              />
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-300">
              Email Address *
            </label>
            <div className="flex items-center h-11 rounded-md border border-white/10 bg-[#0f172a]/50 overflow-hidden focus-within:border-[#319EF6] transition-colors">
              <span className="flex items-center justify-center pl-3.5 pr-2.5 shrink-0">
                <Mail className="h-4 w-4 text-gray-500" />
              </span>
              <input
                type="email"
                placeholder="Enter email address"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className="flex-1 h-full bg-transparent text-gray-200 text-sm placeholder:text-gray-600 outline-none pr-3"
              />
            </div>
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-300">
              Password *
            </label>
            <div className="flex items-center h-11 rounded-md border border-white/10 bg-[#0f172a]/50 overflow-hidden focus-within:border-[#319EF6] transition-colors">
              <span className="flex items-center justify-center pl-3.5 pr-2.5 shrink-0">
                <Key className="h-4 w-4 text-gray-500" />
              </span>
              <input
                type="password"
                placeholder="Enter temporary password"
                value={form.password}
                onChange={(e) => handleChange("password", e.target.value)}
                className="flex-1 h-full bg-transparent text-gray-200 text-sm placeholder:text-gray-600 outline-none pr-3"
              />
            </div>
          </div>

          {/* Role & Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-300">
                Role *
              </label>
              <Select
                value={form.role}
                onValueChange={(val) => handleChange("role", val)}
              >
                <SelectTrigger className="w-full bg-[#0f172a]/50 border-white/10 text-gray-300 h-11 focus:ring-0 focus:ring-offset-0">
                  <SelectValue placeholder="Select a Role" />
                </SelectTrigger>
                <SelectContent className="bg-[#1e293b] border-white/10 text-gray-300">
                  {/* <SelectItem value="Admin">Admin</SelectItem> */}
                  <SelectItem value="Manager">Manager</SelectItem>
                  <SelectItem value="Employee">Employee</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-300">
                Status
              </label>
              <Select
                value={form.status}
                onValueChange={(val) => handleChange("status", val)}
              >
                <SelectTrigger className="w-full bg-[#0f172a]/50 border-white/10 text-gray-300 h-11 focus:ring-0 focus:ring-offset-0">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent className="bg-[#1e293b] border-white/10 text-gray-300">
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                  <SelectItem value="Suspended">Suspended</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Footer */}
        <DialogFooter className="flex flex-row justify-end gap-3 px-8 py-5 border-t border-white/10 shrink-0 bg-[#1e293b]">
          <Button
            variant="outline"
            onClick={handleClose}
            disabled={isSaving}
            className="bg-transparent border-white/10 text-gray-300 hover:bg-white/5 h-11 px-5"
          >
            Cancel
          </Button>
          <Button
            onClick={handleCreate}
            disabled={isSaving}
            className="bg-[#319EF6] hover:bg-[#319EF6]/90 text-white h-11 px-6"
          >
            {isSaving ? "Creating..." : "Create Employee"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
