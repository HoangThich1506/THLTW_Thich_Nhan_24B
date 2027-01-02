"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { brandService } from "@/app/services/apiService";
import { getErrorMessage } from "@/app/lib/axios";

import PageHeader from "@/app/components/admin/PageHeader";
import Table from "@/app/components/admin/Table";
import Alert from "@/app/components/ui/Alert";

export default function BrandTrashPage() {
  const [brands, setBrands] = useState([]);

  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [reloadKey, setReloadKey] = useState(0);

  // Lấy danh sách thương hiệu trong thùng rác
  useEffect(() => {
    let ignore = false;

    async function loadTrash() {
      try {
        setLoading(true);
        setError("");

        const res = await brandService.getTrashed();

        if (ignore) return;

        const items = Array.isArray(res.data)
          ? res.data
          : res.data?.data ?? [];

        setBrands(items);
      } catch (err) {
        if (!ignore) {
          setError(getErrorMessage(err));
          setBrands([]);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadTrash();

    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  // Khôi phục thương hiệu
  async function handleRestore(brand) {
    if (processing) return;

    if (
      !window.confirm(
        `Khôi phục thương hiệu "${brand.name}"?`
      )
    ) {
      return;
    }

    try {
      setProcessing(true);
      setError("");
      setNotice("");

      await brandService.restore(brand.id);

      setNotice("Khôi phục thương hiệu thành công!");
      setReloadKey((prev) => prev + 1);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setProcessing(false);
    }
  }

  // Xóa vĩnh viễn thương hiệu
  async function handleForceDelete(brand) {
    if (processing) return;

    if (
      !window.confirm(
        `Xóa vĩnh viễn "${brand.name}"? Không thể khôi phục!`
      )
    ) {
      return;
    }

    try {
      setProcessing(true);
      setError("");
      setNotice("");

      await brandService.forceDelete(brand.id);

      setNotice("Đã xóa vĩnh viễn thương hiệu!");
      setReloadKey((prev) => prev + 1);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setProcessing(false);
    }
  }

  return (
    <div className="space-y-5 p-6">
      {/* Tiêu đề */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <PageHeader title="Thùng rác thương hiệu" />

        <Link
          href="/admin/brands"
          className="btn-outline"
        >
          Quay lại
        </Link>
      </div>

      {/* Thông báo */}
      <Alert type="error">{error}</Alert>
      <Alert type="success">{notice}</Alert>

      {/* Danh sách */}
      {loading ? (
        <p>Đang tải dữ liệu...</p>
      ) : (
        <Table
          headers={[
            "ID",
            "Tên thương hiệu",
            "Slug",
            "Thao tác",
          ]}
        >
          {brands.length === 0 ? (
            <tr>
              <td colSpan={4} className="text-center">
                Thùng rác trống.
              </td>
            </tr>
          ) : (
            brands.map((brand) => (
              <tr key={brand.id}>
                <td>{brand.id}</td>

                <td className="font-medium">
                  {brand.name}
                </td>

                <td>{brand.slug}</td>

                <td className="space-x-3 whitespace-nowrap">
                  <button
                    type="button"
                    disabled={processing}
                    onClick={() => handleRestore(brand)}
                    className="text-green-600 disabled:opacity-50"
                  >
                    Khôi phục
                  </button>

                  <button
                    type="button"
                    disabled={processing}
                    onClick={() => handleForceDelete(brand)}
                    className="text-red-600 disabled:opacity-50"
                  >
                    Xóa vĩnh viễn
                  </button>
                </td>
              </tr>
            ))
          )}
        </Table>
      )}
    </div>
  );
}