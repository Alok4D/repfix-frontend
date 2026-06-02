"use client";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Edit, Eye } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { EditEmployeeModal } from "./EditEmployeeModal";

interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  joined: string;
}

const getStatusStyles = (status: string) => {
  switch (status) {
    case "Active":
      return "bg-emerald-500/10 text-emerald-500 border-none";
    case "Inactive":
      return "bg-gray-500/10 text-gray-400 border-none";
    case "Suspended":
      return "bg-red-500/10 text-red-500 border-none";
    default:
      return "bg-gray-500/10 text-gray-400";
  }
};

export const EmployeesTable = ({ items }: { items: Employee[] }) => {
  const router = useRouter();
  const [editEmployee, setEditEmployee] = useState<Employee | null>(null);

  return (
    <div className="rounded-xl overflow-hidden border border-white/5 bg-[#1e293b]/20">
      <Table>
        <TableHeader className="bg-[#1e293b]/60">
          <TableRow className="border-none">
            <TableHead className="py-5 px-6 text-gray-300 font-medium">
              Employee ID
            </TableHead>
            <TableHead className="py-5 px-6 text-gray-300 font-medium">
              Name
            </TableHead>
            <TableHead className="py-5 px-6 text-gray-300 font-medium">
              Email
            </TableHead>
            <TableHead className="py-5 px-6 text-gray-300 font-medium">
              Role
            </TableHead>
            <TableHead className="py-5 px-6 text-gray-300 font-medium text-center">
              Status
            </TableHead>
            <TableHead className="py-5 px-6 text-gray-300 font-medium">
              Joined Date
            </TableHead>
            <TableHead className="py-5 px-6 text-gray-300 font-medium text-center">
              Action
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((emp, index) => (
            <TableRow
              key={index}
              className="border-b border-white/5 hover:bg-white/5"
            >
              <TableCell className="text-[#319EF6] px-6">{emp.id}</TableCell>
              <TableCell className="py-5 px-6 text-gray-200">
                {emp.name}
              </TableCell>
              <TableCell className="py-5 px-6 text-gray-400">
                {emp.email}
              </TableCell>
              <TableCell className="py-5 px-6 text-gray-200">
                {emp.role}
              </TableCell>
              <TableCell className="text-center py-5 px-6">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyles(emp.status)}`}
                >
                  {emp.status}
                </span>
              </TableCell>
              <TableCell className="text-gray-400 py-5 px-6">
                {emp.joined}
              </TableCell>
              <TableCell className="text-center py-5 px-6 flex items-center justify-center gap-2">
                <Button
                  onClick={() =>
                    router.push(`/admin-dashboard/employees/${emp.id}`)
                  }
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 text-[#319EF6] hover:text-blue-400 transition-colors cursor-pointer"
                >
                  <Eye className="h-4 w-4" />
                </Button>
                <Button
                  onClick={() => setEditEmployee(emp)}
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 text-[#319EF6] hover:text-blue-400 transition-colors cursor-pointer"
                >
                  <Edit className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {editEmployee && (
        <EditEmployeeModal
          employee={editEmployee}
          isOpen={!!editEmployee}
          onClose={() => setEditEmployee(null)}
        />
      )}
    </div>
  );
};
