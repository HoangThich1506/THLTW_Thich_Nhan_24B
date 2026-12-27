import { notFound } from "next/navigation";

import { getProductById } from "@/app/lib/products";

import PageHeader from "@/app/components/admin/PageHeader";
import ProductForm from "@/app/components/admin/ProductForm";

export const metadata = {
  title: "Sửa sản phẩm",
};

export default async function EditProductPage({ params }) {
  // Lấy ID từ URL
  const { id } = await params;

  // Tìm sản phẩm
  const product = getProductById(id);

  // Không tìm thấy thì trả về 404
  if (!product) {
    notFound();
  }

  return (
    <div>
      <PageHeader
        title={`Sửa sản phẩm #${product.id}`}
      />

      <ProductForm product={product} />
    </div>
  );
}