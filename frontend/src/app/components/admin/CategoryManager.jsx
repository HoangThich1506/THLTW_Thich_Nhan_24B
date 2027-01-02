"use client";

import { useEffect, useState } from "react";

import { categoryService } from "@/app/services/apiService";

import { getErrorMessage } from "@/app/lib/axios";

import CategoryForm from "./CategoryForm";
import Table from "./Table";
import StatusBadge from "./StatusBadge";

import Alert from "@/app/components/ui/Alert";
import Pagination from "@/app/components/ui/Pagination";

const PER_PAGE = 5;

export default function CategoryManager() {

  // Danh sách danh mục
  const [categories, setCategories] = useState([]);

  // Danh mục cha
  const [parents, setParents] = useState([]);

  // Thông tin phân trang
  const [meta, setMeta] = useState(null);

  // Danh mục đang sửa
  const [editing, setEditing] = useState(null);

  // Tìm kiếm
  const [keyword, setKeyword] = useState("");
  const [search, setSearch] = useState("");

  // Trang hiện tại
  const [page, setPage] = useState(1);

  // Tải lại dữ liệu
  const [reloadKey, setReloadKey] = useState(0);

  // Thông báo
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // Trạng thái
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  // ==========================
  // LẤY DANH SÁCH DANH MỤC
  // ==========================

  useEffect(() => {
    let ignore = false;

    async function loadCategories() {
      try {
        setLoading(true);
        setError("");

        const res = await categoryService.getAll({
          keyword: search || undefined,
          page,
          per_page: PER_PAGE,
        });

        if (ignore) return;

        setCategories(res.data.data);
        setMeta(res.data.meta);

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

    loadCategories();

    return () => {
      ignore = true;
    };

  }, [page, search, reloadKey]);

  // ==========================
  // LẤY DANH MỤC CHA
  // ==========================

  useEffect(() => {
    let ignore = false;

    async function loadParents() {
      try {
        const allCategories = [];

        let currentPage = 1;
        let lastPage = 1;

        do {
          const res = await categoryService.getAll({
            page: currentPage,
            per_page: 100,
          });

          if (ignore) return;

          allCategories.push(...res.data.data);

          lastPage = res.data.meta.last_page;
          currentPage++;

        } while (currentPage <= lastPage);

        setParents(
          allCategories.filter(
            (c) => c.parent_id === null
          )
        );

      } catch (err) {
        if (!ignore) {
          setError(getErrorMessage(err));
        }
      }
    }

    loadParents();

    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  // ==========================
  // TÌM KIẾM
  // ==========================

  function handleSearch(e) {
    e.preventDefault();

    setPage(1);
    setSearch(keyword.trim());
  }
 function handleSuccess(message) {
    setNotice(message);
    setError("");
    setEditing(null);
    setReloadKey((prev) => prev + 1);
  }

  // ==========================
  // XÓA MỀM DANH MỤC
  // ==========================

  async function handleDelete(category) {
    if (deleting) return;

    if (!window.confirm(
      `Bạn có muốn xóa danh mục "${category.name}"?`
    )) return;

    try {
      setDeleting(true);
      setError("");
      setNotice("");

      await categoryService.remove(category.id);

      setNotice("Đã chuyển danh mục vào thùng rác!");

      if (editing?.id === category.id) {
        setEditing(null);
      }

      if (categories.length === 1 && page > 1) {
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

  // ==========================
  // GIAO DIỆN
  // ==========================

  return (
    <div className="space-y-5">

      <Alert type="error">{error}</Alert>
      <Alert type="success">{notice}</Alert>

      <div className="grid items-start gap-6 lg:grid-cols-[320px_1fr]">

        {/* Form thêm và sửa */}
        <CategoryForm
          key={editing?.id ?? "new"}
          editing={editing}
          parents={parents}
          onSuccess={handleSuccess}
          onCancel={() => setEditing(null)}
        />

        <div className="space-y-4">

          {/* Tìm kiếm */}
          <form
            onSubmit={handleSearch}
            className="flex gap-2"
          >
            <input
              type="text"
              placeholder="Tìm tên danh mục hoặc slug..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="input flex-1"
            />

            <button type="submit" className="btn">
              Tìm kiếm
            </button>
          </form>

          {/* Danh sách danh mục */}
          {loading ? (
            <p>Đang tải dữ liệu...</p>
          ) : (
            <Table
              headers={[
                "ID",
                "Tên danh mục",
                "Slug",
                "Danh mục cha",
                "Trạng thái",
                "Thao tác",
              ]}
            >
              {categories.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center">
                    Không có danh mục nào.
                  </td>
                </tr>
              ) : (
                categories.map((c) => (
                  <tr key={c.id}>
                    <td>{c.id}</td>

                    <td className="font-medium">
                      {c.name}
                    </td>

                    <td>{c.slug}</td>

                    <td>
                      {c.parent_id === null
                        ? "Danh mục gốc"
                        : parents.find(
                            (p) => p.id === c.parent_id
                          )?.name ?? "Không tìm thấy"}
                    </td>

                    <td>
                      <StatusBadge status={Number(c.status)} />
                    </td>

                    <td className="space-x-3">

                      <button
                        type="button"
                        className="text-blue-600"
                        onClick={() => {
                          setEditing(c);
                          setNotice("");
                          setError("");
                        }}
                      >
                        Sửa
                      </button>

                      <button
                        type="button"
                        className="text-red-600"
                        disabled={deleting}
                        onClick={() => handleDelete(c)}
                      >
                        Xóa
                      </button>

                    </td>
                  </tr>
                ))
              )}
            </Table>
          )}

          {/* Phân trang */}
          {meta && !loading && (
            <Pagination
              currentPage={meta.current_page}
              totalPages={meta.last_page}
              onPageChange={setPage}
            />
          )}

        </div>
      </div>
    </div>
  );
}