import Link from "next/link";

import PageHeader from "@/app/components/admin/PageHeader";
import BrandManager from "@/app/components/admin/BrandManager";

export const metadata = {
  title: "Quản lý thương hiệu",
};

export default function AdminBrandsPage() {
  return (
    <div className="p-6">
      <div className="mb-5 flex items-center justify-between">
        <PageHeader title="Quản lý thương hiệu" />

        <Link
          href="/admin/brands/trash"
          className="btn-outline"
        >
          Thùng rác
        </Link>
      </div>

      <BrandManager />
    </div>
  );
}