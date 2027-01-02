import Link from "next/link";

import PageHeader from "@/app/components/admin/PageHeader";
import CategoryManager from "@/app/components/admin/CategoryManager";

export const metadata = {
  title: "Quản lý danh mục",
};

export default function AdminCategoriesPage() {
  return (
    <div className="p-6">

      <div className="mb-5 flex items-center justify-between">

        <PageHeader title="Quản lý danh mục" />

        <Link
          href="/admin/categories/trash"
          className="btn-outline"
        >
          Thùng rác
        </Link>

      </div>

      <CategoryManager />

    </div>
  );
}