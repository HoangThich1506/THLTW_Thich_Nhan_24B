import PageHeader from "@/app/components/admin/PageHeader";

import CreateProductForm from "@/app/components/admin/CreateProductForm";

export const metadata = {
  title: "Thêm sản phẩm",
};

export default function CreateProductPage() {
  return (
    <div className="p-6">

      <PageHeader title="Thêm sản phẩm" />

      <CreateProductForm />

    </div>
  );
}