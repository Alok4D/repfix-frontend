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
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import * as z from "zod";
import { useForgotPasswordMutation } from "@/lib/feature/auth/authApi";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const forgotPasswordSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const [countdown, setCountdown] = useState(0);

  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });
  const email = useWatch({ control: form.control, name: "email" });

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [countdown]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

  const onSubmit = async (data: ForgotPasswordFormValues) => {
    try {
      const response = await forgotPassword(data).unwrap();
      if (response.success) {
        toast.success(response.message || "Check your email for reset password link!");
        // Start 2-minute countdown (120 seconds)
        setCountdown(120);
      }
    } catch (error: any) {
      console.error("Forgot password failed:", error);
      toast.error(error?.data?.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="bg-[#121926]/80 backdrop-blur-xl border border-white/5 rounded-3xl p-8 sm:p-12 shadow-2xl relative">
      <Link
        href="/login"
        className="absolute left-8 top-10 w-8 h-8 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-500 transition-all"
      >
        <ArrowLeft size={16} />
      </Link>

      <div className="flex flex-col items-center mb-8 pt-6">
        <h1 className="text-2xl font-bold text-white mb-2">
          Forgot your password?
        </h1>
        <p className="text-slate-400 text-sm text-center font-medium max-w-70 leading-relaxed">
          Enter your email address, and we&apos;ll send you a one-time password
          (OTP) to reset your password.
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
                    placeholder="Enter email"
                    className="bg-[#242c3d]/50 border-white/5 h-12 px-4 rounded-xl text-slate-200 placeholder:text-slate-600 focus:ring-blue-500/30 focus:border-blue-500/50"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            disabled={countdown > 0 || !email || isLoading}
            className="w-full h-12 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-bold text-sm shadow-xl shadow-blue-500/20 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending...
              </span>
            ) : countdown > 0 ? (
              `Resend in ${formatTime(countdown)}`
            ) : (
              "Send Link"
            )}
          </Button>

          <p className="text-center text-slate-400 text-sm pt-4">
            Remember your password?{" "}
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
