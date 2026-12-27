"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import Table from "@/app/components/admin/Table";
import StatusBadge from "@/app/components/admin/StatusBadge";
import DemoForm from "@/app/components/ui/DemoForm";
import Field from "@/app/components/ui/Field";

export default function BrandManager({
  initialBrands,
  products,
  editId,
}) {
  const router = useRouter();

  // Khởi tạo danh sách thương hiệu từ mock.js
  const [brands, setBrands] = useState(initialBrands);

  // Tìm thương hiệu đang sửa
  const editing = brands.find(
    (b) => b.id === editId
  );

  // Đếm số sản phẩm thuộc thương hiệu
  function countProducts(id) {
    return products.filter(
      (p) => p.brand_id === id
    ).length;
  }

  // ==============================
  // THÊM VÀ SỬA THƯƠNG HIỆU
  // ==============================
  function handleSave(formData) {
    // Lấy dữ liệu từ form
    const name = formData.get("name").trim();

    const slug = formData
      .get("slug")
      .trim()
      .toLowerCase();

    const logo = formData.get("logo");

    const status = formData.has("status") ? 1 : 0;

    // Kiểm tra dữ liệu
    if (!name || !slug) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return false;
    }

    // Kiểm tra trùng slug
    const exists = brands.some(
      (b) =>
        b.slug === slug &&
        b.id !== editing?.id
    );

    if (exists) {
      alert("Slug thương hiệu đã tồn tại!");
      return false;
    }

    // Kiểm tra file logo
    if (logo?.size && !logo.type.startsWith("image/")) {
      alert("Vui lòng chọn file hình ảnh!");
      return false;
    }

    // Tạo đối tượng dữ liệu thương hiệu
    const data = {
      name: name,
      slug: slug,

      // Giữ logo cũ nếu sửa mà không chọn ảnh mới
      logo: logo?.size
        ? logo
        : editing?.logo ?? null,

      status: status,
    };

    // SỬA THƯƠNG HIỆU
    if (editing) {
      setBrands((prev) =>
        prev.map((b) =>
          b.id === editing.id
            ? { ...b, ...data }
            : b
        )
      );

      // Quay về chế độ thêm mới
      router.replace("/admin/brands", {
        scroll: false,
      });
    }

    // THÊM THƯƠNG HIỆU
    else {
      // Tự động tạo ID mới
      const newBrand = {
        id: Math.max(
          0,
          ...brands.map((b) => b.id)
        ) + 1,

        ...data,
      };

      // Thêm vào danh sách
      setBrands((prev) => [
        ...prev,
        newBrand,
      ]);
    }
  }

  // ==============================
  // XÓA THƯƠNG HIỆU
  // ==============================
  function handleDelete(id) {
    // Kiểm tra thương hiệu có sản phẩm
    if (countProducts(id) > 0) {
      alert(
        "Thương hiệu đang có sản phẩm, không thể xóa!"
      );

      return;
    }

    // Xác nhận xóa
    const confirmDelete = window.confirm(
      "Bạn có chắc chắn muốn xóa thương hiệu này?"
    );

    if (!confirmDelete) return;

    // Xóa thương hiệu khỏi danh sách
    setBrands((prev) =>
      prev.filter((b) => b.id !== id)
    );

    // Nếu đang sửa thương hiệu vừa xóa
    if (editing?.id === id) {
      router.replace("/admin/brands", {
        scroll: false,
      });
    }
  }

  // ==============================
  // GIAO DIỆN
  // ==============================
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">

      {/* FORM THÊM VÀ SỬA THƯƠNG HIỆU */}
      <DemoForm
        key={editing?.id ?? "new"}
        onSave={handleSave}
        message="Đã lưu thương hiệu thành công!"
        className="h-fit space-y-4 rounded-lg border bg-white p-5"
      >

        {/* Tiêu đề form */}
        <h2 className="text-lg font-semibold">
          {editing
            ? `Sửa: ${editing.name}`
            : "Thêm thương hiệu"}
        </h2>

        {/* Tên thương hiệu */}
        <Field
          label="Tên thương hiệu"
          name="name"
          required
        >
          <input
            id="name"
            name="name"
            type="text"
            defaultValue={editing?.name ?? ""}
            placeholder="Nhập tên thương hiệu"
            required
            className="input"
          />
        </Field>

        {/* Slug */}
        <Field
          label="Slug"
          name="slug"
          required
        >
          <input
            id="slug"
            name="slug"
            type="text"
            defaultValue={editing?.slug ?? ""}
            placeholder="Ví dụ: moc-studio"
            required
            className="input"
          />
        </Field>

        {/* Logo thương hiệu */}
        <Field
          label="Logo"
          name="logo"
        >
          <input
            id="logo"
            type="file"
            name="logo"
            accept="image/*"
            className="input"
          />

          {/* Hiển thị tên logo hiện tại */}
          {editing?.logo && (
            <p className="mt-2 break-words text-sm text-gray-500">
              Logo hiện tại: {editing.logo.name}
            </p>
          )}
        </Field>

        {/* Trạng thái */}
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="status"
            defaultChecked={
              editing
                ? editing.status === 1
                : true
            }
          />

          Hiển thị
        </label>

        {/* Nút thêm, cập nhật và hủy */}
        <div className="flex gap-2">

          <button
            type="submit"
            className="btn"
          >
            {editing
              ? "Cập nhật"
              : "Thêm mới"}
          </button>

          {editing && (
            <Link
              href="/admin/brands"
              className="btn-outline"
              scroll={false}
            >
              Hủy
            </Link>
          )}

        </div>

      </DemoForm>

      {/* BẢNG DANH SÁCH THƯƠNG HIỆU */}
      <Table
        headers={[
          "ID",
          "Tên thương hiệu",
          "Slug",
          "Logo",
          "Số sản phẩm",
          "Trạng thái",
          "Thao tác",
        ]}
      >

        {brands.map((b) => (
          <tr key={b.id}>

            {/* ID */}
            <td>{b.id}</td>

            {/* Tên thương hiệu */}
            <td className="font-medium">
              {b.name}
            </td>

            {/* Slug */}
            <td>{b.slug}</td>

            {/* Logo */}
            <td>
              {b.logo
                ? b.logo.name
                : "Chưa có"}
            </td>

            {/* Số sản phẩm */}
            <td>
              {countProducts(b.id)}
            </td>

            {/* Trạng thái */}
            <td>
              <StatusBadge status={b.status} />
            </td>

            {/* Thao tác */}
            <td className="space-x-3 whitespace-nowrap">

              {/* Nút sửa */}
              <Link
                href={`/admin/brands?edit=${b.id}`}
                className="font-medium text-brand"
                scroll={false}
              >
                Sửa
              </Link>

              {/* Nút xóa */}
              <button
                type="button"
                onClick={() => handleDelete(b.id)}
                className="font-medium text-accent"
              >
                Xóa
              </button>

            </td>

          </tr>
        ))}

        {/* Khi danh sách trống */}
        {brands.length === 0 && (
          <tr>
            <td
              colSpan={7}
              className="text-center text-gray-500"
            >
              Chưa có thương hiệu nào.
            </td>
          </tr>
        )}

      </Table>

    </div>
  );
}