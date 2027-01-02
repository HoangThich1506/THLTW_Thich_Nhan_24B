"use client";

import { useEffect, useState } from "react";

import { brandService } from "@/app/services/apiService";
import { getErrorMessage } from "@/app/lib/axios";

import BrandForm from "./BrandForm";
import Table from "./Table";
import StatusBadge from "./StatusBadge";

import Alert from "@/app/components/ui/Alert";
import Pagination from "@/app/components/ui/Pagination";

const PER_PAGE = 5;

// Đọc toàn bộ các trang API trả về để tìm kiếm phía frontend.
async function loadAllBrands(isCancelled) {
  const items = [];

  let page = 1;
  let lastPage = 1;

  do {
    const res = await brandService.getAll({
      page,
      per_page: 100,
    });

    if (isCancelled()) return [];

    const result = res.data;

    if (Array.isArray(result)) {
      return result;
    }

    items.push(...(result.data ?? []));

    lastPage =
      result.meta?.last_page ??
      result.last_page ??
      1;

    page++;
  } while (page <= lastPage);

  return items;
}

export default function BrandManager() {
  const [brands, setBrands] = useState([]);
  const [editing, setEditing] = useState(null);

  const [keyword, setKeyword] = useState("");
  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);
  const [reloadKey, setReloadKey] = useState(0);

  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // Lấy danh sách thương hiệu
  useEffect(() => {
    let ignore = false;

    async function loadBrands() {
      try {
        setLoading(true);
        setError("");

        const items = await loadAllBrands(() => ignore);

        if (ignore) return;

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

    loadBrands();

    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  // Tìm theo tên hoặc slug
  const filteredBrands = brands.filter((brand) => {
    const text = `${brand.name ?? ""} ${brand.slug ?? ""}`;

    return text
      .toLowerCase()
      .includes(search.toLowerCase());
  });

  // Phân trang phía frontend
  const lastPage = Math.max(
    1,
    Math.ceil(filteredBrands.length / PER_PAGE)
  );

  const currentPage = Math.min(page, lastPage);

  const visibleBrands = filteredBrands.slice(
    (currentPage - 1) * PER_PAGE,
    currentPage * PER_PAGE
  );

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

  async function handleDelete(brand) {
    if (deleting) return;

    const confirmed = window.confirm(
      `Bạn có muốn chuyển thương hiệu "${brand.name}" vào thùng rác?`
    );

    if (!confirmed) return;

    try {
      setDeleting(true);
      setError("");
      setNotice("");

      await brandService.remove(brand.id);

      setNotice("Đã chuyển thương hiệu vào thùng rác!");

      if (editing?.id === brand.id) {
        setEditing(null);
      }

      if (visibleBrands.length === 1 && currentPage > 1) {
        setPage(currentPage - 1);
      }

      setReloadKey((prev) => prev + 1);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-5">
      <Alert type="error">{error}</Alert>
      <Alert type="success">{notice}</Alert>

      <div className="grid items-start gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
        <BrandForm
          key={editing?.id ?? "new"}
          editing={editing}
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
              placeholder="Tìm tên thương hiệu hoặc slug..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="input min-w-0 flex-1"
            />

            <button type="submit" className="btn">
              Tìm kiếm
            </button>
          </form>

          {/* Danh sách */}
          {loading ? (
            <p>Đang tải dữ liệu...</p>
          ) : (
            <Table
              headers={[
                "ID",
                "Tên thương hiệu",
                "Slug",
                "Trạng thái",
                "Thao tác",
              ]}
            >
              {visibleBrands.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center">
                    Không có thương hiệu nào.
                  </td>
                </tr>
              ) : (
                visibleBrands.map((brand) => (
                  <tr key={brand.id}>
                    <td>{brand.id}</td>

                    <td className="font-medium">
                      {brand.name}
                    </td>

                    <td>{brand.slug}</td>

                    <td>
                      <StatusBadge
                        status={Number(brand.status)}
                      />
                    </td>

                    <td className="space-x-3 whitespace-nowrap">
                      <button
                        type="button"
                        disabled={deleting}
                        className="text-blue-600"
                        onClick={() => {
                          setEditing(brand);
                          setError("");
                          setNotice("");
                        }}
                      >
                        Sửa
                      </button>

                      <button
                        type="button"
                        disabled={deleting}
                        className="text-red-600 disabled:opacity-50"
                        onClick={() => handleDelete(brand)}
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
          {!loading && (
            <>
              <p className="text-sm text-gray-500">
                Tổng cộng {filteredBrands.length} thương hiệu
              </p>

              <Pagination
                currentPage={currentPage}
                totalPages={lastPage}
                onPageChange={setPage}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}