"use client";

import { useState } from "react";

import { categoryService } from "@/app/services/apiService";

import {
  getErrorMessage,
  getFieldErrors,
} from "@/app/lib/axios";

import Field from "@/app/components/ui/Field";
import Alert from "@/app/components/ui/Alert";

export default function CategoryForm({
  editing,
  parents,
  onSuccess,
  onCancel,
}) {

  // Kiểm tra thêm hay sửa
  const isEdit = Boolean(editing);

  // Trạng thái lưu
  const [saving, setSaving] = useState(false);

  // Lỗi chung
  const [error, setError] = useState("");

  // Lỗi từng trường
  const [errors, setErrors] = useState({});

  // Xử lý thêm và sửa
  async function handleSubmit(e) {
    e.preventDefault();

    if (saving) return;

    const form = e.currentTarget;

    const formData = new FormData(form);

    // Lấy dữ liệu người dùng nhập
    const data = {
      name: formData.get("name").trim(),

      slug: formData.get("slug").trim() || null,

      parent_id:
        Number(formData.get("parent_id")) || null,

      status: formData.has("status") ? 1 : 0,
    };

    setSaving(true);
    setError("");
    setErrors({});

    try {

      // Sửa danh mục
      if (isEdit) {
        await categoryService.update(
          editing.id,
          data
        );
      } else {

        // Thêm danh mục
        await categoryService.create(data);

        form.reset();
      }

      // Thông báo cho component cha
      onSuccess(
        isEdit
          ? "Cập nhật danh mục thành công!"
          : "Thêm danh mục thành công!"
      );

    } catch (err) {

      setError(getErrorMessage(err));

      setErrors(getFieldErrors(err));

    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-lg border bg-white p-5"
    >

      {/* Tiêu đề */}
      <h2 className="text-lg font-semibold">
        {isEdit
          ? `Sửa: ${editing.name}`
          : "Thêm danh mục"}
      </h2>

      {/* Thông báo lỗi */}
      <Alert type="error">
        {error}
      </Alert>

      {/* Tên danh mục */}
      <Field
        label="Tên danh mục *"
        error={errors.name}
      >
        <input
          name="name"
          defaultValue={editing?.name ?? ""}
          placeholder="Nhập tên danh mục"
          maxLength={150}
          required
          className="input"
        />
      </Field>

      {/* Slug */}
      <Field
        label="Slug"
        error={errors.slug}
      >
        <input
          name="slug"
          defaultValue={editing?.slug ?? ""}
          placeholder="Tự tạo nếu để trống"
          maxLength={180}
          className="input"
        />
      </Field>

      {/* Danh mục cha */}
      <Field
        label="Danh mục cha"
        error={errors.parent_id}
      >
        <select
          name="parent_id"
          defaultValue={editing?.parent_id ?? ""}
          className="input"
        >

          <option value="">
            -- Danh mục gốc --
          </option>

          {parents
            .filter((c) => c.id !== editing?.id)
            .map((c) => (
              <option
                key={c.id}
                value={c.id}
              >
                {c.name}
              </option>
            ))}

        </select>
      </Field>

      {/* Trạng thái */}
      <label className="flex items-center gap-2 text-sm">

        <input
          type="checkbox"
          name="status"
          defaultChecked={
            isEdit
              ? Boolean(editing.status)
              : true
          }
        />

        Hiển thị
      </label>

      {/* Nút thao tác */}
      <div className="flex gap-2">

        <button
          type="submit"
          disabled={saving}
          className="btn disabled:opacity-50"
        >
          {saving
            ? "Đang lưu..."
            : isEdit
            ? "Cập nhật"
            : "Thêm mới"}
        </button>

        {isEdit && (
          <button
            type="button"
            onClick={onCancel}
            disabled={saving}
            className="btn-outline"
          >
            Hủy
          </button>
        )}

      </div>
    </form>
  );
}