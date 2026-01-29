"use client";

import { useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B0F1A] px-4">

      {/* LOGIN CARD */}
      <div className="w-full max-w-md bg-[#121826] border border-white/10 rounded-xl shadow-xl p-8">

        {/* Header */}
        <h1 className="text-2xl font-semibold text-white text-center">
          Sign in to your account
        </h1>
        <p className="text-gray-400 text-sm text-center mt-1">
          Task Management Platform
        </p>

        {/* Form */}
        <form className="mt-6 space-y-4">

          {/* Email */}
          <div>
            <label className="block text-sm text-gray-300 mb-1">
              Email address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="
                w-full px-4 py-2
                rounded-md
                bg-[#0B0F1A]
                border border-white/10
                text-white
                placeholder-gray-500
                focus:outline-none
                focus:ring-2 focus:ring-indigo-500
              "
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-gray-300 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className="
                  w-full px-4 py-2 pr-16
                  rounded-md
                  bg-[#0B0F1A]
                  border border-white/10
                  text-white
                  placeholder-gray-500
                  focus:outline-none
                  focus:ring-2 focus:ring-indigo-500
                "
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-2 text-sm text-gray-400 hover:text-white"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="
              w-full py-2
              rounded-md
              bg-indigo-600 hover:bg-indigo-700
              transition
              font-medium text-white
            "
          >
            Sign In
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-xs text-gray-500 mt-6">
          © 2026 Task Manager
        </p>
      </div>
    </div>
  );
}
