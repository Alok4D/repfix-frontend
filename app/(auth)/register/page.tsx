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
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useRegisterMutation } from "@/lib/feature/auth/authApi";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const registerSchema = z
  .object({
    fullName: z.string().min(1, "Full name is required"),
    email: z
      .string()
      .min(1, "Email is required")
      .email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const form = useForm<RegisterFormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(registerSchema as any),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const [register, { isLoading }] = useRegisterMutation();

  const onSubmit = async (data: RegisterFormValues) => {
    try {
      const response = await register({
        name: data.fullName,
        email: data.email,
        password: data.password,
      }).unwrap();

      if (response.success) {
        toast.success(response.message || "Account created successfully!");
        router.push("/login");
      }
    } catch (error: any) {
      console.error("Registration failed:", error);
      toast.error(error?.data?.message || "Registration failed. Please try again.");
    }
  };

  return (
    <div className="bg-[#121926]/80 backdrop-blur-xl border border-white/5 rounded-3xl p-8 sm:p-10 shadow-2xl">
      <div className="flex flex-col items-center mb-8">
      <Link href={"/"}>
        <div className="relative w-[78.2px] h-[68.8px] mb-8 flex items-center justify-center">
          <Image
            src="/auth_logo.png"
            alt="RepFix.ai"
            fill
            className="object-contain"
            priority
          />
        </div>
      </Link>
        <h1 className="text-2xl font-bold text-white mb-2 text-center">
          Create Your Account
        </h1>
        <p className="text-slate-500 text-[13px] text-center font-bold px-4 leading-tight">
          Join ORM Pro to manage and protect your digital reputation
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-300 text-sm font-semibold">
                  Full Name
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="jonsnow464@gmail.com"
                    className="bg-[#242c3d]/50 border-white/5 h-12 px-4 rounded-xl text-slate-200 placeholder:text-slate-600 focus:ring-blue-500/30 focus:border-blue-500/50"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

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
                    className="bg-[#242c3d]/50 border-white/5 h-12 px-4 rounded-xl text-slate-200 placeholder:text-slate-600 focus:ring-blue-500/30 focus:border-blue-500/50"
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

          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-300 text-sm font-semibold">
                  Confirm Password
                </FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="********"
                      className="bg-[#242c3d]/50 border-white/5 h-12 px-4 pr-12 rounded-xl text-slate-200 placeholder:text-slate-600 focus:ring-blue-500/30 focus:border-blue-500/50"
                      {...field}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-12 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-bold text-sm shadow-xl shadow-blue-500/20 mt-4 active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                Creating Account...
              </span>
            ) : (
              "Create Account"
            )}
          </Button>

          <p className="text-center text-slate-400 text-sm pt-4">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-blue-400 hover:text-blue-300 font-bold transition-colors"
            >
              Sign In
            </Link>
          </p>
        </form>
      </Form>
    </div>
  );
}
