import { brands, products } from "@/app/data/mock";

import PageHeader from "@/app/components/admin/PageHeader";
import BrandManager from "@/app/components/admin/BrandManager";

export const metadata = {
  title: "Quản lý thương hiệu",
};

export default async function AdminBrandsPage({
  searchParams,
}) {
  // Lấy ID thương hiệu cần sửa từ URL
  const { edit } = await searchParams;

  return (
    <div className="p-6">

      {/* Tiêu đề trang */}
      <PageHeader title="Quản lý thương hiệu" />

      {/* Quản lý thương hiệu */}
      <BrandManager
        initialBrands={brands}
        products={products}
        editId={edit ? Number(edit) : null}
      />

    </div>
  );
}