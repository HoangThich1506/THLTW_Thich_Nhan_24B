import Link from "next/link";

import {
  products,
  getCategoryName,
  getBrandName,
} from "@/app/lib/products";

import { paginate } from "@/app/lib/paginate";
import { formatPrice } from "@/app/lib/format";

import PageHeader from "@/app/components/admin/PageHeader";
import SearchForm from "@/app/components/admin/SearchForm";
import StatusBadge from "@/app/components/admin/StatusBadge";
import Table from "@/app/components/admin/Table";
import Pagination from "@/app/components/ui/Pagination";

export const metadata = {
  title: "Quản lý sản phẩm",
};

export default async function AdminProductsPage({
  searchParams,
}) {
  const { q = "", page } = await searchParams;

  // Tìm kiếm theo tên hoặc SKU
  const filtered = products.filter((product) =>
    `${product.name} ${product.sku}`
      .toLowerCase()
      .includes(q.toLowerCase())
  );

  // Phân trang 5 sản phẩm
  const { data, meta } = paginate(filtered, page, 5);

  return (
    <div>
      {/* Tiêu đề */}
      <PageHeader
        title="Quản lý sản phẩm"
        actionHref="/admin/products/create"
        actionLabel="+ Thêm sản phẩm"
      />

      {/* Tìm kiếm */}
      <SearchForm
        action="/admin/products"
        defaultValue={q}
        placeholder="Tên hoặc SKU..."
      />

      {/* Bảng sản phẩm */}
      <Table
        headers={[
          "ID",
          "SKU",
          "Tên sản phẩm",
          "Danh mục",
          "Thương hiệu",
          "Giá",
          "Tồn",
          "Trạng thái",
          "Thao tác",
        ]}
      >
        {data.map((product) => (
          <tr key={product.id}>
            <td>{product.id}</td>

            <td>{product.sku}</td>

            <td className="font-medium">
              {product.name}
            </td>

            <td>
              {getCategoryName(product.category_id)}
            </td>

            <td>
              {getBrandName(product.brand_id)}
            </td>

            <td className="whitespace-nowrap">
              {formatPrice(
                product.sale_price ?? product.price
              )}
            </td>

            <td>{product.quantity}</td>

            <td>
              <StatusBadge status={product.status} />
            </td>

            <td className="whitespace-nowrap">
              <Link
                href={`/admin/products/${product.id}/edit`}
                className="mr-3 font-medium text-brand"
              >
                Sửa
              </Link>

              <button
                type="button"
                className="font-medium text-red-600"
              >
                Xóa
              </button>
            </td>
          </tr>
        ))}
      </Table>

      {/* Tổng số sản phẩm */}
      <p className="mt-3 text-sm text-gray-500">
        Tổng: {meta.total} sản phẩm
      </p>

      {/* Phân trang */}
      <Pagination
        meta={meta}
        basePath="/admin/products"
        query={q ? { q } : {}}
      />
    </div>
  );
}