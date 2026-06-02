"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { UserPlus } from "lucide-react";
import { CreateEmployeeModal } from "./CreateEmployeeModal";
import { PageHeader } from "@/components/common/PageHeader";

export const EmployeesHeader = ({ title }: { title: string }) => {
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    return (
        <>
            <PageHeader
                title={title}
                action={
                    <Button
                        onClick={() => setIsCreateModalOpen(true)}
                        className="bg-[#319EF6] hover:bg-[#319EF6]/90 text-white gap-2 font-medium px-4 py-2 h-10 rounded-md"
                    >
                        <UserPlus className="h-4 w-4" />
                        Create Employee
                    </Button>
                }
            />

            <CreateEmployeeModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
            />
        </>
    );
};
