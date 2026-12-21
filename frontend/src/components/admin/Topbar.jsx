import Link from "next/link";

export default function Topbar() {
  return (
    <header className="flex items-center justify-between border-b bg-white px-6 py-4">
      <Link href="/" className="text-sm text-gray-600 hover:underline">
        ← Về cửa hàng
      </Link>

      <span className="text-sm">Xin chào, <strong>Admin</strong></span>
    </header>
  );
}