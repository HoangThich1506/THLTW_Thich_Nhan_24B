"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { productService } from "@/app/services/apiService";
import { getErrorMessage } from "@/app/lib/axios";
import ProductThumbCell from "./ProductThumbCell";
import Alert from "@/app/components/ui/Alert";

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
  const [deleting, setDeleting] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  // Lấy danh sách sản phẩm
  useEffect(() => {
    let ignore = false;

    async function fetchProducts() {
      try {
        setLoading(true);
        setError("");

        const res = await productService.getAll({
          keyword: search || undefined,
          page,
          per_page: PER_PAGE,
        });

        if (ignore) return;

        const result = res.data;

        setProducts(result.data || []);

        setMeta(
          result.meta || {
            current_page: result.current_page,
            last_page: result.last_page,
            total: result.total,
          }
        );
      } catch (err) {
        if (!ignore) {
          setError(getErrorMessage(err));
          setProducts([]);
          setMeta(null);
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

  // Xóa mềm sản phẩm
  async function handleDelete(product) {
    const confirmed = window.confirm(
      `Bạn có chắc muốn xóa "${product.name}" không?`
    );

    if (!confirmed) return;

    try {
      setDeleting(true);
      setError("");
      setMessage("");

      const res = await productService.remove(product.id);

      setMessage(
        res.data?.message || "Xóa sản phẩm thành công."
      );

      // Nếu trang hiện tại chỉ còn một sản phẩm
      if (products.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      } else {
        setReloadKey((prev) => prev + 1);
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  }

  // Tìm kiếm
  function handleSearch(e) {
    e.preventDefault();

    setMessage("");
    setError("");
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

        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/products/trash"
            className="rounded-lg border bg-white px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            Thùng rác
          </Link>

          <Link
            href="/admin/products/create"
            className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            + Thêm sản phẩm
          </Link>
        </div>
      </div>

      {/* Thống kê */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">
            Tổng sản phẩm
          </p>

          <p className="mt-2 text-2xl font-bold text-gray-800">
            {meta?.total ?? 0}
          </p>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">
            Trang hiện tại
          </p>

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
          className="min-w-0 flex-1 rounded-lg border px-4 py-3 text-sm"
        />

        <button
          type="submit"
          className="rounded-lg bg-gray-800 px-6 py-3 text-sm font-semibold text-white"
        >
          Tìm kiếm
        </button>
      </form>

      {/* Thông báo */}
      <Alert type="success">{message}</Alert>
      <Alert type="error">{error}</Alert>

      {/* Bảng sản phẩm */}
      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-4">Sản phẩm</th>
                <th className="px-5 py-4">SKU</th>
                <th className="px-5 py-4">Danh mục</th>
                <th className="px-5 py-4">Giá</th>
                <th className="px-5 py-4">Tồn kho</th>
                <th className="px-5 py-4">Trạng thái</th>
                <th className="px-5 py-4">Thao tác</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center">
                    Đang tải dữ liệu...
                  </td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center">
                    Không tìm thấy sản phẩm.
                  </td>
                </tr>
              ) : (
                products.map((product) => {
                  const active =
                    product.status === true || product.status === 1;

                  return (
                    <tr key={product.id} className="hover:bg-gray-50">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <ProductThumbCell product={product} />

                          <div>
                            <p className="font-semibold">
                              {product.name}
                            </p>

                            <p className="text-xs text-gray-400">
                              ID: {product.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        {product.sku || "—"}
                      </td>

                      <td className="px-5 py-4">
                        {product.category?.name ||
                          `ID: ${product.category_id ?? "—"}`}
                      </td>

                      <td className="px-5 py-4 font-semibold">
                        {formatPrice(product.price)}
                      </td>

                      <td className="px-5 py-4">
                        {product.stock_quantity ?? 0}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            active
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {active ? "Đang bán" : "Ngừng bán"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex gap-3">
                          <Link
                            href={`/admin/products/${product.id}/edit`}
                            className="font-medium text-blue-600"
                          >
                            Sửa
                          </Link>

                          <button
                            type="button"
                            disabled={deleting}
                            onClick={() => handleDelete(product)}
                            className="font-medium text-red-600 disabled:opacity-50"
                          >
                            Xóa
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Phân trang */}
        {!loading && meta && (
          <div className="flex flex-wrap items-center justify-between gap-4 border-t px-5 py-4">
            <p className="text-sm text-gray-500">
              Tổng cộng {meta.total ?? 0} sản phẩm
              {" · "}Trang {currentPage}/{lastPage}
            </p>

            <div className="flex gap-2">
              <button
                type="button"
                disabled={currentPage <= 1 || deleting}
                onClick={() => setPage(currentPage - 1)}
                className="rounded-lg border px-3 py-2 disabled:opacity-40"
              >
                Trước
              </button>

              <button
                type="button"
                disabled={currentPage >= lastPage || deleting}
                onClick={() => setPage(currentPage + 1)}
                className="rounded-lg border px-3 py-2 disabled:opacity-40"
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