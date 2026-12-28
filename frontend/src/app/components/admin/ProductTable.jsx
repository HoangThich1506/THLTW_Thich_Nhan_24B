
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { productService } from "@/app/services/apiService";
import { getErrorMessage } from "@/app/lib/axios";
import ProductThumbCell from "./ProductThumbCell";

const PER_PAGE = 8;

function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(Number(price) || 0);
}

export default function ProductTable() {
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState(null);

  const [keyword, setKeyword] = useState("");
  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Dùng để yêu cầu tải lại danh sách sau khi xóa
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function fetchProducts() {
      try {
        setLoading(true);
        setError("");

        const response = await productService.getAll({
          keyword: search || undefined,
          page,
          per_page: PER_PAGE,
        });

        if (ignore) return;

        const result = response.data;

        setProducts(result.data || []);

        setMeta(
          result.meta || {
            current_page: result.current_page,
            last_page: result.last_page,
            total: result.total,
            per_page: result.per_page,
          }
        );
      } catch (err) {
        if (!ignore) {
          setError(getErrorMessage(err));
          setProducts([]);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      ignore = true;
    };
  }, [page, search, reloadKey]);

  async function handleDelete(product) {
    const confirmed = window.confirm(
      `Bạn có chắc muốn xóa "${product.name}" không?`
    );

    if (!confirmed) return;

    try {
      setError("");

      await productService.remove(product.id);

      // Nếu trang chỉ còn một sản phẩm,
      // chuyển về trang trước.
      if (products.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      } else {
        setReloadKey((prev) => prev + 1);
      }
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  function handleSearch(e) {
    e.preventDefault();
    setPage(1);
    setSearch(keyword.trim());
  }

  const currentPage = meta?.current_page || page;
  const lastPage = meta?.last_page || 1;

  return (
    <div className="space-y-6">

      {/* Tiêu đề */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Quản lý sản phẩm
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Quản lý danh sách sản phẩm của cửa hàng
          </p>
        </div>

        <Link
          href="/admin/products/create"
          className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          + Thêm sản phẩm
        </Link>
      </div>

      {/* Thống kê */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Tổng sản phẩm</p>
          <p className="mt-2 text-2xl font-bold text-gray-800">
            {meta?.total ?? 0}
          </p>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Trang hiện tại</p>
          <p className="mt-2 text-2xl font-bold text-blue-600">
            {currentPage} / {lastPage}
          </p>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">
            Số sản phẩm mỗi trang
          </p>
          <p className="mt-2 text-2xl font-bold text-green-600">
            {PER_PAGE}
          </p>
        </div>
      </div>

      {/* Tìm kiếm */}
      <form
        onSubmit={handleSearch}
        className="flex flex-col gap-3 rounded-xl border bg-white p-4 shadow-sm sm:flex-row"
      >
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Tìm theo tên sản phẩm hoặc SKU..."
          className="min-w-0 flex-1 rounded-lg border px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <button
          type="submit"
          className="rounded-lg bg-gray-800 px-6 py-3 text-sm font-semibold text-white hover:bg-gray-700"
        >
          Tìm kiếm
        </button>
      </form>

      {/* Lỗi */}
      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Bảng */}
      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-4">Sản phẩm</th>
                <th className="px-5 py-4">SKU</th>
                <th className="px-5 py-4">Danh mục</th>
                <th className="px-5 py-4">Giá</th>
                <th className="px-5 py-4">Tồn kho</th>
                <th className="px-5 py-4">Trạng thái</th>
                <th className="px-5 py-4 text-center">Thao tác</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-gray-500">
                    Đang tải dữ liệu...
                  </td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-gray-500">
                    Không tìm thấy sản phẩm.
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr
                    key={product.id}
                    className="transition hover:bg-gray-50"
                  >
                    {/* Sản phẩm */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <ProductThumbCell product={product} />

                        <div>
                          <p className="font-semibold text-gray-800">
                            {product.name}
                          </p>
                          <p className="text-xs text-gray-400">
                            ID: {product.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* SKU */}
                    <td className="px-5 py-4 text-gray-600">
                      {product.sku || "—"}
                    </td>

                    {/* Danh mục */}
                    <td className="px-5 py-4 text-gray-600">
                      {product.category?.name || `ID: ${product.category_id ?? "—"}`}
                    </td>

                    {/* Giá */}
                    <td className="px-5 py-4 font-semibold text-gray-800">
                      {formatPrice(product.price)}
                    </td>

                    {/* Tồn kho */}
                    <td className="px-5 py-4">
                      {product.stock_quantity ?? 0}
                    </td>

                    {/* Trạng thái */}
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          product.status === true || product.status === 1
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {product.status === true || product.status === 1
                          ? "Đang bán"
                          : "Ngừng bán"}
                      </span>
                    </td>

                    {/* Thao tác */}
                    <td className="px-5 py-4 text-center">
                      <div className="flex justify-center gap-3">
                        <Link
                          href={`/admin/products/${product.id}/edit`}
                          className="font-medium text-blue-600 hover:text-blue-800"
                        >
                          Sửa
                        </Link>

                        <button
                          type="button"
                          onClick={() => handleDelete(product)}
                          className="font-medium text-red-500 hover:text-red-700"
                        >
                          Xóa
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Phân trang */}
        {!loading && meta && (
          <div className="flex flex-wrap items-center justify-between gap-4 border-t bg-white px-5 py-4">
            <p className="text-sm text-gray-500">
              Tổng cộng <strong>{meta.total ?? 0}</strong> sản phẩm
              {" · "}Trang {currentPage}/{lastPage}
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setPage(currentPage - 1)}
                className="rounded-lg border px-3 py-2 text-sm hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Trước
              </button>

              {Array.from(
                { length: lastPage },
                (_, index) => index + 1
              )
                .filter(
                  (number) =>
                    number === 1 ||
                    number === lastPage ||
                    Math.abs(number - currentPage) <= 1
                )
                .map((number) => (
                  <button
                    type="button"
                    key={number}
                    onClick={() => setPage(number)}
                    className={`h-9 min-w-9 rounded-lg px-3 text-sm font-medium ${
                      number === currentPage
                        ? "bg-blue-600 text-white"
                        : "border hover:bg-gray-50"
                    }`}
                  >
                    {number}
                  </button>
                ))}

              <button
                type="button"
                disabled={currentPage >= lastPage}
                onClick={() => setPage(currentPage + 1)}
                className="rounded-lg border px-3 py-2 text-sm hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Sau
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
