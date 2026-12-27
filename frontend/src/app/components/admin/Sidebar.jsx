"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Danh sách menu quản trị
const menus = [
  {
    name: "Sản phẩm",
    href: "/admin/products",
  },
  {
    name: "Danh mục",
    href: "/admin/categories",
  },
  {
    name: "Thương hiệu",
    href: "/admin/brands",
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-44 shrink-0 bg-gray-900 p-4 text-white md:w-56">

      {/* Tiêu đề */}
      <p className="mb-6 text-lg font-bold">
        Quản trị shop
      </p>

      {/* Menu quản trị */}
      <nav
        aria-label="Menu quản trị"
        className="space-y-2"
      >

        {menus.map((menu) => {
          // Kiểm tra menu đang được chọn
          const active =
            pathname === menu.href ||
            pathname.startsWith(`${menu.href}/`);

          return (
            <Link
              key={menu.href}
              href={menu.href}
              className={`block rounded-md px-3 py-2 text-sm transition ${
                active
                  ? "bg-blue-600 font-semibold text-white"
                  : "text-gray-300 hover:bg-gray-700"
              }`}
            >
              {menu.name}
            </Link>
          );
        })}

      </nav>

    </aside>
  );
}