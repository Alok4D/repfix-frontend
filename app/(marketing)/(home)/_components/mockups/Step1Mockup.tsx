import { motion } from "framer-motion";
import { EyeOff } from "lucide-react";
import Image from "next/image";

export function Step1Mockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-112.5 bg-[#161D27] rounded-2xl p-8 border-2 border-[#319EF666] shadow-2xl flex flex-col items-center text-white font-sans"
    >
      {/* Logo Section */}
      <div className="flex flex-col items-center mb-8">
        <Image
          src="/auth_logo.png"
          alt="RepFix.ai Logo"
          className="w-20 h-20 mb-2 object-contain"
          width={100}
          height={100}
        />
      </div>

      <h3 className="text-2xl font-semibold mb-2 text-center">Welcome Back!</h3>
      <p className="text-sm text-gray-400 mb-8 text-center px-2">
        Enter your credentials to access your ORM dashboard
      </p>

      <div className="w-full space-y-6">
        {/* Email Field */}
        <div className="space-y-2">
          <label className="text-sm font-normal text-gray-200">
            Email address
          </label>
          <input
            type="email"
            placeholder="jonsnow464@gmail.com"
            className="w-full bg-[#2A313C] border-none rounded-xl py-3.5 px-4 text-sm text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
            disabled
          />
        </div>

        {/* Password Field */}
        <div className="space-y-2">
          <label className="text-sm font-normal text-gray-200">Password</label>
          <div className="relative">
            <input
              type="password"
              value="********"
              className="w-full bg-[#2A313C] border-none rounded-xl py-3.5 px-4 text-sm text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
              readOnly
            />
            <EyeOff className="w-5 h-5 absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer" />
          </div>
        </div>

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between text-xs sm:text-sm">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked
              className="w-4 h-4 rounded border-gray-700 bg-gray-800 text-blue-500 focus:ring-0"
            />
            <span className="text-gray-300">Remember Me</span>
          </label>
          <button className="text-gray-400 hover:text-white transition-colors">
            Forget password?
          </button>
        </div>

        {/* Sign In Button */}
        <button className="w-full bg-[#359CF5] hover:bg-blue-500 text-white font-semibold py-3.5 rounded-xl text-md transition-all shadow-lg shadow-blue-500/10 mt-2 hover:scale-[1.02] active:scale-[0.98]">
          Sign In
        </button>

        {/* Sign Up Link */}
        <p className="text-center text-sm text-gray-400 mt-4">
          Don&apos;t have an account?{" "}
          <span className="text-[#359CF5] font-medium cursor-pointer hover:underline">
            Sign Up
          </span>
        </p>
      </div>
    </motion.div>
  );
}
