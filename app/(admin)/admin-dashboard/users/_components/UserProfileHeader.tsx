"use client";
import { PageHeader } from "@/components/common/PageHeader";

export default function UserProfileHeader({ name }: { name: string }) {
    return (
        <PageHeader
            title={`User Profile: ${name}`}
            showBackButton={true}
            className="mb-8"
        />
    );
}
