import { categories, products } from "@/app/data/mock";
import PageHeader from "@/app/components/admin/PageHeader";
import CategoryManager from "@/app/components/admin/CategoryManager";

export const metadata = {
  title: "Quản lý danh mục",
};

export default async function AdminCategoriesPage({
  searchParams,
}) {
  const { edit } = await searchParams;

  return (
    <div className="p-6">
      <PageHeader title="Quản lý danh mục" />

      <CategoryManager
        initialCategories={categories}
        products={products}
        editId={Number(edit)}
      />
    </div>
  );
}