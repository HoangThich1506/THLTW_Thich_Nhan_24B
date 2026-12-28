
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  products,
  getCategoryName,
  getBrandName,
} from "@/app/lib/products";

import { formatPrice } from "@/app/lib/format";
import StatusBadge from "@/app/components/admin/StatusBadge";
import Table from "@/app/components/admin/Table";

export default function AdminProductsPage() {
  const [productList, setProductList] = useState(products);
  const [q, setQ] = useState("");

  // Lấy dữ liệu đã xóa từ localStorage
  useEffect(() => {
    const deleted = JSON.parse(
      localStorage.getItem("deletedProducts") || "[]"
    );

  //   setProductList(
  //     products.filter((p) => !deleted.includes(p.id))
  //   );
  }, []);

  // Xóa sản phẩm
  const handleDelete = (id, name) => {
    const confirmDelete = window.confirm(
      `Bạn có chắc muốn xóa sản phẩm "${name}" không?`
    );

    if (!confirmDelete) return;

    const deleted = JSON.parse(
      localStorage.getItem("deletedProducts") || "[]"
    );

    const updatedDeleted = [...deleted, id];

    localStorage.setItem(
      "deletedProducts",
      JSON.stringify(updatedDeleted)
    );

    setProductList((prev) =>
      prev.filter((product) => product.id !== id)
    );

    alert("Xóa sản phẩm thành công!");
  };

  // Tìm kiếm
  const filtered = productList.filter((product) =>
    `${product.name} ${product.sku}`
      .toLowerCase()
      .includes(q.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Tiêu đề */}
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Quản lý sản phẩm
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Quản lý danh sách, giá bán và tình trạng sản phẩm.
              </p>
            </div>

            <Link
              href="/admin/products/create"
              className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              + Thêm sản phẩm
            </Link>
          </div>
        </div>

        {/* Thống kê */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Tổng sản phẩm</p>
            <p className="mt-2 text-3xl font-bold">
              {products.length}
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Đang hiển thị</p>
            <p className="mt-2 text-3xl font-bold text-green-600">
              {productList.filter((p) => p.status === 1).length}
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Đang ẩn</p>
            <p className="mt-2 text-3xl font-bold text-red-500">
              {productList.filter((p) => p.status === 0).length}
            </p>
          </div>
        </div>

        {/* Danh sách */}
        <div className="overflow-hidden rounded-xl border bg-white shadow-sm">

          <div className="flex flex-col justify-between gap-4 border-b p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-gray-800">
                Danh sách sản phẩm
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Tổng sản phẩm: {filtered.length}
              </p>
            </div>

            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Tìm tên hoặc SKU..."
              className="w-full rounded-lg border px-4 py-2 text-sm outline-none focus:border-blue-500 sm:w-80"
            />
          </div>

          <div className="overflow-x-auto">
            <Table
              headers={[
                "ID",
                "SKU",
                "Tên sản phẩm",
                "Danh mục",
                "Thương hiệu",
                "Giá",
                "Tồn kho",
                "Trạng thái",
                "Thao tác",
              ]}
            >
              {filtered.map((product) => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>{product.sku}</td>
                  <td className="font-semibold">{product.name}</td>
                  <td>{getCategoryName(product.category_id)}</td>
                  <td>{getBrandName(product.brand_id)}</td>
                  <td>
                    {formatPrice(
                      product.sale_price ?? product.price
                    )}
                  </td>
                  <td>{product.quantity}</td>
                  <td>
                    <StatusBadge status={product.status} />
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/admin/products/${product.id}/edit`}
                        className="rounded-md bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600"
                      >
                        Sửa
                      </Link>

                      <button
                        type="button"
                        onClick={() =>
                          handleDelete(product.id, product.name)
                        }
                        className="rounded-md bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-100"
                      >
                        Xóa
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={9}
                    className="py-8 text-center text-gray-500"
                  >
                    Không tìm thấy sản phẩm.
                  </td>
                </tr>
              )}
            </Table>
          </div>
        </div>

      </div>
    </div>
  );
}
