"use client";

import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import baseApi from "../api/baseApi";
import { useDispatch } from "react-redux";

import { useLogoutMutation } from "../feature/auth/authApi";
import { toast } from "sonner";

export const useLogout = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [logoutMutation] = useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logoutMutation({}).unwrap();
      
      // 1. Clear tokens from localStorage
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");

      // 2. Clear cookies for middleware (very important)
      Cookies.remove("accessToken", { path: '/' });

      // 3. Reset RTK Query state
      dispatch(baseApi.util.resetApiState());

      toast.success("Logged out successfully");

      // 4. Force hard refresh to home page
      // This is more reliable than router.push for clearing in-memory state
      window.location.href = "/";
    } catch (error: any) {
      console.error("Logout failed:", error);
      
      // Clear data anyway for security
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");
      Cookies.remove("accessToken", { path: '/' });
      dispatch(baseApi.util.resetApiState());
      
      window.location.href = "/";
    }
  };

  return handleLogout;
};
