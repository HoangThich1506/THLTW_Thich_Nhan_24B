"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { categoryService } from "@/app/services/apiService";
import { getErrorMessage } from "@/app/lib/axios";

import PageHeader from "@/app/components/admin/PageHeader";
import Table from "@/app/components/admin/Table";
import Alert from "@/app/components/ui/Alert";

export default function CategoryTrashPage() {
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [reloadKey, setReloadKey] = useState(0);

  // Lấy danh sách trong thùng rác
  useEffect(() => {
    let ignore = false;

    async function loadTrash() {
      try {
        setLoading(true);
        setError("");

        const res = await categoryService.getTrashed();

        if (!ignore) {
          setCategories(res.data.data);
        }
      } catch (err) {
        if (!ignore) {
          setError(getErrorMessage(err));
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

  // Khôi phục danh mục
  async function handleRestore(category) {
    if (processing) return;

    if (!window.confirm(
      `Khôi phục danh mục "${category.name}"?`
    )) return;

    try {
      setProcessing(true);
      setError("");
      setNotice("");

      await categoryService.restore(category.id);

      setNotice("Khôi phục danh mục thành công!");

      setReloadKey((prev) => prev + 1);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setProcessing(false);
    }
  }

  // Xóa vĩnh viễn
  async function handleForceDelete(category) {
    if (processing) return;

    if (!window.confirm(
      `Xóa vĩnh viễn "${category.name}"? Không thể khôi phục!`
    )) return;

    try {
      setProcessing(true);
      setError("");
      setNotice("");

      await categoryService.forceDelete(category.id);

      setNotice("Đã xóa vĩnh viễn danh mục!");

      setReloadKey((prev) => prev + 1);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setProcessing(false);
    }
  }

  // Giao diện
  return (
    <div className="space-y-5 p-6">

      <div className="flex items-center justify-between">
        <PageHeader title="Thùng rác danh mục" />

        <Link
          href="/admin/categories"
          className="btn-outline"
        >
          Quay lại
        </Link>
      </div>

      <Alert type="error">{error}</Alert>
      <Alert type="success">{notice}</Alert>

      {loading ? (
        <p>Đang tải dữ liệu...</p>
      ) : (
        <Table
          headers={[
            "ID",
            "Tên danh mục",
            "Slug",
            "Thao tác",
          ]}
        >
          {categories.length === 0 ? (
            <tr>
              <td colSpan={4} className="text-center">
                Thùng rác trống.
              </td>
            </tr>
          ) : (
            categories.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>

                <td>{c.name}</td>

                <td>{c.slug}</td>

                <td className="space-x-3">
                  <button
                    disabled={processing}
                    onClick={() => handleRestore(c)}
                    className="text-green-600"
                  >
                    Khôi phục
                  </button>

                  <button
                    disabled={processing}
                    onClick={() => handleForceDelete(c)}
                    className="text-red-600"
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