"use client";

import { usePathname } from "next/navigation";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AdminShell({ children }) {
  const pathname = usePathname();

  if (pathname === "/admin/login") {
    return (
      <div className="grid min-h-screen place-items-center bg-gray-100 p-4">
        {children}
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />
        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
}