import ProductTable from "@/app/components/admin/ProductTable";

export const metadata = {
  title: "Quản lý sản phẩm",
};

export default function AdminProductsPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        <ProductTable />
      </div>
    </div>
  );
}