"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Header({ user }) {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/login");
  };

  return (
    <header className="border-b bg-white">
      <div className="page-wrapper flex justify-between items-center">
        <h1 className="heading-md">Welcome, {user.email}</h1>

        <button
          onClick={handleLogout}
          className="btn-secondary flex items-center gap-2"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </header>
  );
}