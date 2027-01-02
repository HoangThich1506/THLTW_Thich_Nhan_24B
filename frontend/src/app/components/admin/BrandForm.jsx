"use client";

import { useState } from "react";

import { brandService } from "@/app/services/apiService";

import {
  getErrorMessage,
  getFieldErrors,
} from "@/app/lib/axios";

import Field from "@/app/components/ui/Field";
import Alert from "@/app/components/ui/Alert";

export default function BrandForm({
  editing,
  onSuccess,
  onCancel,
}) {
  const isEdit = Boolean(editing);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});

  async function handleSubmit(e) {
    e.preventDefault();

    if (saving) return;

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name").trim(),
      slug: formData.get("slug").trim() || null,
      status: formData.has("status") ? 1 : 0,
    };

    setSaving(true);
    setError("");
    setErrors({});

    try {
      if (isEdit) {
        await brandService.update(editing.id, data);
      } else {
        await brandService.create(data);
        form.reset();
      }

      onSuccess(
        isEdit
          ? "Cập nhật thương hiệu thành công!"
          : "Thêm thương hiệu thành công!"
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
      <h2 className="text-lg font-semibold">
        {isEdit
          ? `Sửa: ${editing.name}`
          : "Thêm thương hiệu"}
      </h2>

      <Alert type="error">{error}</Alert>

      <Field
        label="Tên thương hiệu *"
        error={errors.name}
      >
        <input
          name="name"
          type="text"
          defaultValue={editing?.name ?? ""}
          placeholder="Nhập tên thương hiệu"
          maxLength={255}
          required
          className="input"
        />
      </Field>

      <Field label="Slug" error={errors.slug}>
        <input
          name="slug"
          type="text"
          defaultValue={editing?.slug ?? ""}
          placeholder="Tự tạo nếu để trống"
          maxLength={255}
          className="input"
        />
      </Field>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          name="status"
          defaultChecked={
            isEdit ? Boolean(Number(editing.status)) : true
          }
        />

        Hiển thị
      </label>

      {errors.status && (
        <p className="text-sm text-red-600">
          {errors.status}
        </p>
      )}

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