import PageHeader from "@/app/components/admin/PageHeader";
import ProductForm from "@/app/components/admin/ProductForm";

export const metadata = {
  title: "Thêm sản phẩm",
};

export default function CreateProductPage() {
  return (
    <div className="p-6">

      <PageHeader title="Thêm sản phẩm" />

      <ProductForm />

    </div>
  );
}