"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useLoginMutation } from "@/lib/feature/auth/authApi";
import { zodResolver } from "@hookform/resolvers/zod";
import { decodeJwt } from "jose";
import Cookies from "js-cookie";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";

const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const fullAdminRoles = new Set(["ADMIN", "SUPER_ADMIN"]);
const limitedAdminRoles = new Set(["EMPLOYEE", "MANAGER"]);

const getRoleFromToken = (token: string) => {
  try {
    const decoded = decodeJwt(token) as {
      role?: string;
      userRole?: string;
      user?: { role?: string; userRole?: string };
      data?: { role?: string; userRole?: string };
    };

    const role =
      decoded.role ??
      decoded.userRole ??
      decoded.user?.role ??
      decoded.user?.userRole ??
      decoded.data?.role ??
      decoded.data?.userRole;

    return role?.trim().toUpperCase();
  } catch {
    return undefined;
  }
};

const getAdminDefaultRedirect = (role?: string) =>
  role && limitedAdminRoles.has(role)
    ? "/admin-dashboard/users"
    : "/admin-dashboard";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<LoginFormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(loginSchema as any),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const [login, { isLoading }] = useLoginMutation();

  const onSubmit = async (data: LoginFormValues) => {
    try {
      const response = await login({
        email: data.email,
        password: data.password,
      }).unwrap();

      if (response.success) {
        const token = response.data.result.accessToken;
        const refreshToken = response.data.result.refreshToken;

        toast.success(response.message || "Logged in successfully!");

        // Save tokens to localStorage for RTK Query
        localStorage.setItem("accessToken", token);
        localStorage.setItem("refreshToken", refreshToken);

        // Set cookie for middleware redirection
        Cookies.set("accessToken", token, { expires: 1 }); // 1 day

        const role = getRoleFromToken(token);

        if (role && (fullAdminRoles.has(role) || limitedAdminRoles.has(role))) {
          router.push(getAdminDefaultRedirect(role));
          return;
        }

        router.push("/user-dashboard");
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error("Login failed:", error);
      toast.error(
        error?.data?.message || "Invalid email or password. Please try again.",
      );
    }
  };

  return (
    <div className="bg-[#121926]/80 backdrop-blur-xl border border-white/5 rounded-3xl p-8 sm:p-10 shadow-2xl">
      <div className="flex flex-col items-center mb-8">
        <div className="relative w-[78.2px] h-[68.8px] mb-8 flex items-center justify-center">
          <Link href="/" title="Back to Homepage" className="w-full h-full">
            <Image
              src="/auth_logo.png"
              alt="RepFix.ai"
              fill
              className="object-contain"
              priority
            />
          </Link>
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">Welcome Back!</h1>
        <p className="text-slate-400 text-sm text-center font-medium">
          Enter your credentials to access your ORM dashboard
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-300 text-sm font-semibold">
                  Email address
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="jonsnow464@gmail.com"
                    className=" bg-[#242c3d]/50 border-white/5 h-12 px-4 rounded-xl text-slate-200 placeholder:text-slate-600 focus:ring-blue-500/30 focus:border-blue-500/50"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-300 text-sm font-semibold">
                  Password
                </FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="********"
                      className="bg-[#242c3d]/50 border-white/5 h-12 px-4 pr-12 rounded-xl text-slate-200 placeholder:text-slate-600 focus:ring-blue-500/30 focus:border-blue-500/50"
                      {...field}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex items-center justify-end">
            <Link
              href="/forgot-password"
              className="text-sm text-slate-300 hover:text-white transition-colors font-medium underline underline-offset-4 decoration-slate-700 hover:decoration-slate-500"
            >
              Forget password?
            </Link>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-12 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-bold text-sm shadow-xl shadow-blue-500/20 active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                Signing In...
              </span>
            ) : (
              "Sign In"
            )}
          </Button>

          <p className="text-center text-slate-400 text-sm pt-4">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="text-blue-400 hover:text-blue-300 font-bold transition-colors"
            >
              Sign Up
            </Link>
          </p>
        </form>
      </Form>
    </div>
  );
}
