"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import Table from "@/app/components/admin/Table";
import StatusBadge from "@/app/components/admin/StatusBadge";
import DemoForm from "@/app/components/ui/DemoForm";
import Field from "@/app/components/ui/Field";

export default function CategoryManager({
  initialCategories,
  products,
  editId,
}) {
  const router = useRouter();

  const [categories, setCategories] =
    useState(initialCategories);

  // Tìm danh mục đang sửa
  const editing = categories.find(
    (c) => c.id === editId
  );

  // Đếm số sản phẩm thuộc danh mục
  const countProducts = (id) =>
    products.filter((p) => p.category_id === id).length;

  // Lấy danh mục cha
  const parents = categories.filter(
    (c) => !c.parent_id && c.id !== editing?.id
  );

  // Thêm và sửa danh mục
  function handleSave(formData) {
    const data = {
      name: formData.get("name").trim(),
      slug: formData.get("slug").trim(),
      parent_id: Number(formData.get("parent_id")) || null,
      status: formData.has("status") ? 1 : 0,
    };

    if (!data.name || !data.slug) {
      alert("Vui lòng nhập tên và slug.");
      return false;
    }

    if (
      categories.some(
        (c) => c.slug === data.slug && c.id !== editing?.id
      )
    ) {
      alert("Slug đã tồn tại.");
      return false;
    }

    if (
      editing &&
      data.parent_id &&
      categories.some((c) => c.parent_id === editing.id)
    ) {
      alert("Danh mục đang có danh mục con.");
      return false;
    }

    if (editing) {
      // Sửa danh mục
      setCategories((prev) =>
        prev.map((c) =>
          c.id === editing.id
            ? { ...c, ...data }
            : c
        )
      );

      router.replace("/admin/categories");
    } else {
      // Thêm danh mục
      const newCategory = {
        id: Math.max(0, ...categories.map((c) => c.id)) + 1,
        ...data,
      };

      setCategories((prev) => [...prev, newCategory]);

      formData; // Không cần gửi API ở Buổi 1
    }
  }

  // Xóa danh mục
  function handleDelete(id) {
    if (countProducts(id) > 0) {
      alert("Danh mục đang có sản phẩm, không thể xóa.");
      return;
    }

    if (categories.some((c) => c.parent_id === id)) {
      alert("Danh mục đang có danh mục con.");
      return;
    }

    if (!confirm("Bạn có chắc muốn xóa danh mục này?")) {
      return;
    }

    setCategories((prev) =>
      prev.filter((c) => c.id !== id)
    );

    if (editing?.id === id) {
      router.replace("/admin/categories");
    }
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[320px_1fr]">

      {/* FORM THÊM VÀ SỬA */}
      <DemoForm
        key={editing?.id ?? "new"}
        onSave={handleSave}
        message="Đã lưu danh mục."
        className="h-fit space-y-4 rounded-lg border bg-white p-5"
      >
        <h2 className="font-semibold">
          {editing
            ? `Sửa: ${editing.name}`
            : "Thêm danh mục"}
        </h2>

        <Field label="Tên danh mục">
          <input
            name="name"
            defaultValue={editing?.name}
            required
            className="input"
          />
        </Field>

        <Field label="Slug">
          <input
            name="slug"
            defaultValue={editing?.slug}
            required
            className="input"
          />
        </Field>

        <Field label="Danh mục cha">
          <select
            name="parent_id"
            defaultValue={editing?.parent_id ?? ""}
            className="input"
          >
            <option value="">
              -- Không (danh mục gốc) --
            </option>

            {parents.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </Field>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="status"
            defaultChecked={
              editing ? editing.status === 1 : true
            }
          />
          Hiển thị
        </label>

        <div className="flex gap-2">
          <button type="submit" className="btn">
            {editing ? "Cập nhật" : "Thêm mới"}
          </button>

          {editing && (
            <Link
              href="/admin/categories"
              className="btn-outline"
            >
              Hủy
            </Link>
          )}
        </div>
      </DemoForm>

      {/* BẢNG DANH MỤC */}
      <Table
        headers={[
          "ID",
          "Tên danh mục",
          "Slug",
          "Số sản phẩm",
          "Trạng thái",
          "Thao tác",
        ]}
      >
        {categories.map((c) => (
          <tr key={c.id}>
            <td>{c.id}</td>

            <td className="font-medium">
              {c.name}
            </td>

            <td>{c.slug}</td>

            <td>{countProducts(c.id)}</td>

            <td>
              <StatusBadge status={c.status} />
            </td>

            <td className="space-x-3 whitespace-nowrap">
              <Link
                href={`/admin/categories?edit=${c.id}`}
                className="text-brand"
              >
                Sửa
              </Link>

              <button
                type="button"
                onClick={() => handleDelete(c.id)}
                className="text-accent"
              >
                Xóa
              </button>
            </td>
          </tr>
        ))}
      </Table>
    </div>
  );
}