"use client";

import { useState } from "react";
import Field from "./Field";

export default function DemoForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    category: "",
    description: "",
    active: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Form data:", form);
    alert("Lưu dữ liệu thành công!");
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100";

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        {/* Tiêu đề */}
        <div className="mb-7">
          <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
            <span>Dashboard</span>
            <span>/</span>
            <span className="text-blue-600">Biểu mẫu</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Thông tin biểu mẫu
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Vui lòng điền đầy đủ thông tin bên dưới để lưu dữ liệu.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
        >
          <div className="border-b border-gray-100 px-6 py-5">
            <h2 className="font-semibold text-gray-900">
              Thông tin cơ bản
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Các trường có dấu <span className="text-red-500">*</span> là bắt buộc.
            </p>
          </div>

          <div className="space-y-6 px-6 py-6">
            {/* Tên */}
            <Field label="Tên" name="name" required>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Ví dụ: Nguyễn Văn A"
                className={inputClass}
                required
              />
            </Field>

            {/* Email */}
            <Field label="Email" name="email" required>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="example@email.com"
                className={inputClass}
                required
              />
            </Field>

            {/* Danh mục */}
            <Field label="Danh mục" name="category">
              <select
                id="category"
                name="category"
                value={form.category}
                onChange={handleChange}
                className={`${inputClass} cursor-pointer`}
              >
                <option value="">Chọn danh mục</option>
                <option value="1">Danh mục 1</option>
                <option value="2">Danh mục 2</option>
              </select>
            </Field>

            {/* Mô tả */}
            <Field label="Mô tả" name="description">
              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Nhập nội dung mô tả..."
                rows={5}
                className={`${inputClass} resize-y`}
              />
            </Field>

            {/* Kích hoạt */}
            <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 px-4 py-4">
              <div>
                <p className="text-sm font-semibold text-gray-800">
                  Trạng thái hoạt động
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Cho phép kích hoạt hoặc tạm ngưng dữ liệu.
                </p>
              </div>

              <label className="relative inline-flex cursor-pointer items-center">
                <input
                  type="checkbox"
                  name="active"
                  checked={form.active}
                  onChange={handleChange}
                  className="peer sr-only"
                />
                <div className="h-6 w-11 rounded-full bg-gray-300 transition peer-checked:bg-blue-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-100 after:absolute after:left-[3px] after:top-[3px] after:h-[18px] after:w-[18px] after:rounded-full after:bg-white after:shadow-sm after:transition-all peer-checked:after:translate-x-5" />
              </label>
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-col-reverse gap-3 border-t border-gray-100 bg-gray-50 px-6 py-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() =>
                setForm({
                  name: "",
                  email: "",
                  category: "",
                  description: "",
                  active: true,
                })
              }
              className="rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
            >
              Làm mới
            </button>

            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
            >
              Lưu dữ liệu
            </button>
          </div>
        </form>

        <p className="mt-4 text-center text-xs text-gray-400">
          Các thông tin của bạn sẽ được xử lý sau khi nhấn Lưu dữ liệu.
        </p>
      </div>
    </div>
  );
}