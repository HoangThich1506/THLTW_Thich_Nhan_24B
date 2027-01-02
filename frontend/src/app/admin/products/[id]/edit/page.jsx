import PageHeader from "@/app/components/admin/PageHeader";
import ProductForm from "@/app/components/admin/ProductForm";

export const metadata = {
  title: "Sửa sản phẩm",
};

export default async function EditProductPage({
  params,
}) {
  // Lấy ID từ URL
  const { id } = await params;

  return (
    <div className="p-6">

      <PageHeader
        title={`Sửa sản phẩm #${id}`}
      />

      <ProductForm productId={id} />

    </div>
  );
}