import React from "react";
import Link from "next/link";
import "../globals.css";

export default function CanBoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-blue-200">
      {/* Header */}
      <header className="bg-white shadow-md py-4 px-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-blue-700">Quản lý Cán bộ</h1>
        <nav>
          <Link href="/can-bo" className="text-blue-600 hover:underline mx-2">
            Danh sách
          </Link>
          <Link href="/admin" className="text-gray-600 hover:underline mx-2">
            Trang admin
          </Link>
        </nav>
      </header>
      <div className="flex flex-1">
        {/* Main Content - Sidebar bên phải */}
        <main className="flex-1 p-8">{children}</main>
      </div>
      {/* Footer */}
      <footer className="bg-white/80 text-center py-4 text-gray-500 border-t border-blue-100">
        © 2026 Cán bộ SSR. All rights reserved.
      </footer>
    </div>
  );
}
