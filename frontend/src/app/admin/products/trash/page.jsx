"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { productService } from "@/app/services/apiService";
import { getErrorMessage } from "@/app/lib/axios";
import Alert from "@/app/components/ui/Alert";
import Table from "@/app/components/admin/Table";
import PageHeader from "@/app/components/admin/PageHeader";

const PER_PAGE = 8;

export default function ProductTrashPage() {
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState(null);

  const [page, setPage] = useState(1);
  const [reloadKey, setReloadKey] = useState(0);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Lấy sản phẩm trong thùng rác
  useEffect(() => {
    let ignore = false;

    async function fetchTrashedProducts() {
      try {
        setLoading(true);
        setError("");

        const res = await productService.getTrashed({
          page,
          per_page: PER_PAGE,
        });

        if (ignore) return;

        const result = res.data;

        // Hỗ trợ Laravel trả data trực tiếp hoặc có meta
        const paginator =
          result.data && !Array.isArray(result.data)
            ? result.data
            : result;

        const items = Array.isArray(paginator)
          ? paginator
          : paginator.data || [];

        const pagination = paginator.meta || {
          current_page: paginator.current_page || page,
          last_page: paginator.last_page || 1,
          total: paginator.total ?? items.length,
        };

        setProducts(items);
        setMeta(pagination);

        // Trang hiện tại không còn hợp lệ
        if (page > pagination.last_page) {
          setPage(Math.max(1, pagination.last_page));
        }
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

    fetchTrashedProducts();

    return () => {
      ignore = true;
    };
  }, [page, reloadKey]);

  // Tải lại danh sách sau thao tác
  function reloadProducts() {
    if (products.length === 1 && page > 1) {
      setPage((prev) => prev - 1);
    } else {
      setReloadKey((prev) => prev + 1);
    }
  }

  // Khôi phục sản phẩm
  async function handleRestore(product) {
    const confirmed = window.confirm(
      `Bạn có chắc muốn khôi phục "${product.name}" không?`
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);
      setError("");
      setMessage("");

      const res = await productService.restore(product.id);

      setMessage(
        res.data?.message || "Khôi phục sản phẩm thành công."
      );

      reloadProducts();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setActionLoading(false);
    }
  }

  // Xóa vĩnh viễn sản phẩm
  async function handleForceDelete(product) {
    const confirmed = window.confirm(
      `Bạn có chắc muốn xóa vĩnh viễn "${product.name}" không? Thao tác này không thể hoàn tác.`
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);
      setError("");
      setMessage("");

      const res = await productService.forceDelete(product.id);

      setMessage(
        res.data?.message || "Xóa vĩnh viễn sản phẩm thành công."
      );

      reloadProducts();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setActionLoading(false);
    }
  }

  const currentPage = meta?.current_page || page;
  const lastPage = meta?.last_page || 1;

  return (
    <div className="space-y-6">
      <PageHeader title="Thùng rác sản phẩm" />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-gray-500">
          Khôi phục hoặc xóa vĩnh viễn sản phẩm đã xóa.
        </p>

        <Link
          href="/admin/products"
          className="rounded-lg border bg-white px-4 py-2 text-sm font-semibold text-gray-700"
        >
          Quay lại sản phẩm
        </Link>
      </div>

      {/* Thông báo */}
      <Alert type="success">{message}</Alert>
      <Alert type="error">{error}</Alert>

      {/* Bảng thùng rác */}
      <div className="rounded-xl border bg-white p-4 shadow-sm">
        <Table
          headers={[
            "ID",
            "Tên sản phẩm",
            "SKU",
            "Ngày xóa",
            "Thao tác",
          ]}
        >
          {loading ? (
            <tr>
              <td colSpan={5} className="py-10 text-center">
                Đang tải dữ liệu...
              </td>
            </tr>
          ) : products.length === 0 ? (
            <tr>
              <td colSpan={5} className="py-10 text-center">
                Thùng rác không có sản phẩm.
              </td>
            </tr>
          ) : (
            products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>

                <td className="font-semibold">
                  {product.name}
                </td>

                <td>{product.sku || "—"}</td>

                <td>
                  {product.deleted_at
                    ? new Date(product.deleted_at).toLocaleString(
                        "vi-VN"
                      )
                    : "—"}
                </td>

                <td>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={actionLoading}
                      onClick={() => handleRestore(product)}
                      className="rounded-lg bg-green-600 px-3 py-2 text-xs font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                    >
                      Khôi phục
                    </button>

                    <button
                      type="button"
                      disabled={actionLoading}
                      onClick={() => handleForceDelete(product)}
                      className="rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                    >
                      Xóa vĩnh viễn
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </Table>

        {/* Phân trang */}
        {!loading && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-gray-500">
              Tổng cộng {meta?.total ?? 0} sản phẩm
              {" · "}Trang {currentPage}/{lastPage}
            </p>

            <div className="flex gap-2">
              <button
                type="button"
                disabled={currentPage <= 1 || actionLoading}
                onClick={() => setPage(currentPage - 1)}
                className="rounded-lg border px-3 py-2 disabled:opacity-40"
              >
                Trước
              </button>

              <button
                type="button"
                disabled={currentPage >= lastPage || actionLoading}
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