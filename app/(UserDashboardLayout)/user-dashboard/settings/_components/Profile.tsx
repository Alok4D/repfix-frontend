"use client";

import { useState } from "react";
import { Pencil, Eye, EyeOff, Loader } from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";
import { useGetMeQuery, useUpdateProfileMutation } from "@/lib/feature/auth/authApi";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

interface ProfileProps {
    onRequestDelete: () => void;
}

export default function Profile({ onRequestDelete }: ProfileProps) {
    const { data: userData } = useGetMeQuery(undefined);
    const [updateProfileInfo, { isLoading: isInfoUpdating }] = useUpdateProfileMutation();
    const [updatePassword, { isLoading: isPasswordUpdating }] = useUpdateProfileMutation();
    const user = userData?.data;

    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [profileImage, setProfileImage] = useState("https://i.pravatar.cc/150?u=john");
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: ""
    });

    useEffect(() => {
        if (user) {
            setForm({
                name: user.name || "",
                email: user.email || "",
                phone: user.Phone || ""
            });
            if (user.profilePicture) {
                setProfileImage(user.profilePicture);
            }
        }
    }, [user]);

    const [passwords, setPasswords] = useState({
        current: "",
        new: "",
        confirm: ""
    });

    const [isEditing, setIsEditing] = useState(false);
    const [isEditingPassword, setIsEditingPassword] = useState(false);

    const handleUpdateInfo = async () => {
        try {
            const formData = new FormData();
            formData.append("name", form.name);
            formData.append("phone", form.phone);
            if (selectedFile) {
                formData.append("image", selectedFile);
            }

            const res = await updateProfileInfo(formData).unwrap();
            if (res.success) {
                toast.success("Profile updated successfully!");
                setIsEditing(false);
                setSelectedFile(null);
            }
        } catch (error: any) {
            const errorMessage = error?.data?.message || "Failed to update profile";
            toast.error(errorMessage);
        }
    };

    const handleUpdatePassword = async () => {
        if (isEditingPassword) {
            if (!passwords.current || !passwords.new || !passwords.confirm) {
                toast.error("Please fill in all password fields");
                return;
            }
            if (passwords.new !== passwords.confirm) {
                toast.error("New passwords do not match!");
                return;
            }

            try {
                const formData = new FormData();
                formData.append("oldPassword", passwords.current);
                formData.append("newPassword", passwords.new);

                const res = await updatePassword(formData).unwrap();
                if (res.success) {
                    toast.success("Password changed successfully!");
                    setPasswords({ current: "", new: "", confirm: "" });
                    setIsEditingPassword(false);
                }
            } catch (error: any) {
                const errorMessage = error?.data?.message || "Failed to update password";
                toast.error(errorMessage);
            }
        } else {
            setIsEditingPassword(true);
        }
    };

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfileImage(reader.result as string);
                toast.success("Photo selected!");
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="space-y-6 pb-10">
            {/* Basic Information */}
            <div className="p-8 rounded-xl bg-[#1e293b]/20 border border-white/5 relative">
                <div className="flex items-center justify-between mb-8">
                    <h3 className="text-sm font-semibold text-white tracking-wider">Basic Information</h3>
                </div>

                <div className="flex items-center gap-6 mb-10">
                    <div className="relative w-[100px] h-[100px] rounded-full overflow-hidden border-2 border-white/10 group">
                        <Image
                            src={profileImage}
                            alt="Profile"
                            fill
                            sizes="100px"
                            priority
                            className="object-cover"
                        />
                        <div
                            onClick={() => document.getElementById('photo-upload')?.click()}
                            className="absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity opacity-0 group-hover:opacity-100 cursor-pointer"
                        >
                            <Pencil className="h-5 w-5 text-white" />
                        </div>
                    </div>
                    <input
                        id="photo-upload"
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={handlePhotoChange}
                    />
                    <button
                        onClick={() => document.getElementById('photo-upload')?.click()}
                        className="px-5 py-3 bg-[#319EF6] text-white rounded-lg font-medium text-sm transition-all hover:bg-[#319EF6]/90"
                    >
                        Change Photo
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    <div className="space-y-2.5">
                        <label className="text-sm font-medium text-gray-400">Full Name *</label>
                        <input
                            type="text"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="w-full bg-[#0f172a]/50 border border-white/10 rounded-lg px-4 py-3.5 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#319EF6]/50 transition-colors"
                        />
                    </div>

                    <div className="space-y-2.5">
                        <label className="text-sm font-medium text-gray-400">Email *</label>
                        <input
                            type="email"
                            value={form.email}
                            readOnly
                            className="w-full bg-[#0f172a]/50 border border-white/10 rounded-lg px-4 py-3.5 text-white/50 placeholder:text-gray-600 focus:outline-none cursor-not-allowed"
                        />
                    </div>
                    <div className="space-y-2.5">
                        <label className="text-sm font-medium text-gray-400">Phone Number *</label>
                        <input
                            type="text"
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            className="w-full bg-[#0f172a]/50 border border-white/10 rounded-lg px-4 py-3.5 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#319EF6]/50 transition-colors"
                        />
                    </div>
                </div>

                <button
                    onClick={handleUpdateInfo}
                    disabled={isInfoUpdating}
                    className="mt-10 px-8 py-3 bg-[#319EF6] text-white rounded-lg font-medium text-sm hover:bg-[#319EF6]/90 transition-all min-w-[120px] flex items-center justify-center gap-2"
                >
                    {isInfoUpdating && <Loader className="w-4 h-4 animate-spin" />}
                    {isInfoUpdating ? "Saving..." : "Update Profile"}
                </button>
            </div>

            {/* Change Password */}
            <div className="p-8 rounded-xl bg-[#1e293b]/20 border border-white/5">
                <h3 className="text-sm font-semibold text-white tracking-wider mb-8">Change Password</h3>

                <div className="space-y-6">
                    <div className="space-y-2.5">
                        <label className="text-sm font-medium text-gray-400">Current Password</label>
                        <div className="relative">
                            <input
                                type={showCurrentPassword ? "text" : "password"}
                                value={passwords.current}
                                onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                                className="w-full bg-[#0f172a]/50 border border-white/10 rounded-lg px-4 py-3.5 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#319EF6]/50 transition-colors"
                            />
                            <button
                                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 transition-colors hover:text-white"
                            >
                                {showCurrentPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                            </button>
                        </div>
                    </div>

                    <div className="space-y-2.5">
                        <label className="text-sm font-medium text-gray-400">New Password</label>
                        <div className="relative">
                            <input
                                type={showNewPassword ? "text" : "password"}
                                value={passwords.new}
                                onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                                className="w-full bg-[#0f172a]/50 border border-white/10 rounded-lg px-4 py-3.5 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#319EF6]/50 transition-colors"
                            />
                            <button
                                onClick={() => setShowNewPassword(!showNewPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 transition-colors hover:text-white"
                            >
                                {showNewPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                            </button>
                        </div>
                    </div>

                    <div className="space-y-2.5">
                        <label className="text-sm font-medium text-gray-400">Confirm New Password</label>
                        <div className="relative">
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                value={passwords.confirm}
                                onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                                className="w-full bg-[#0f172a]/50 border border-white/10 rounded-lg px-4 py-3.5 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#319EF6]/50 transition-colors"
                            />
                            <button
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 transition-colors hover:text-white"
                            >
                                {showConfirmPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                            </button>
                        </div>
                    </div>
                </div>

                <button
                    onClick={handleUpdatePassword}
                    disabled={isPasswordUpdating}
                    className="mt-10 px-8 py-3 bg-[#319EF6] text-white rounded-lg font-medium text-sm hover:bg-[#319EF6]/90 transition-all min-w-[120px] flex items-center justify-center gap-2"
                >
                    {isPasswordUpdating && <Loader className="w-4 h-4 animate-spin" />}
                    {isPasswordUpdating ? "Saving..." : "Save Password"}
                </button>
            </div>

            {/* Danger Zone (Optional, kept for completeness but polished) */}
            <div className="p-8 rounded-xl bg-[#1e293b]/10 border border-red-500/10">
                <h3 className="text-sm font-semibold text-red-500 tracking-wider mb-2">Danger Zone</h3>
                <p className="text-sm text-gray-400 mb-6 font-normal">Once you delete your account, there is no going back. Please be certain.</p>

                <button
                    onClick={onRequestDelete}
                    className="px-6 py-3 border border-red-500/30 text-red-500 rounded-lg font-medium text-sm hover:bg-red-500/10 transition-all font-sans"
                >
                    Request Account Deletion
                </button>
            </div>
        </div>
    );
}
