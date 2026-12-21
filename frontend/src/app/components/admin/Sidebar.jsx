import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-44 shrink-0 bg-gray-900 p-4 text-white md:w-56">
      <p className="mb-6 text-lg font-bold">Quản trị shop</p>

      <nav aria-label="Menu quản trị">
        <Link
          href="/admin/products"
          className="block rounded-md px-3 py-2 text-sm hover:bg-gray-700"
        >
          Sản phẩm
        </Link>
      </nav>
    </aside>
  );
}