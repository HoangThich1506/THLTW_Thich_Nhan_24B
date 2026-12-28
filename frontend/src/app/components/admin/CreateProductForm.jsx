"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  productService,
  catalogService,
} from "@/app/services/apiService";

import {
  getErrorMessage,
  getFieldErrors,
} from "@/app/lib/axios";

import Field from "@/app/components/ui/Field";
import Alert from "@/app/components/ui/Alert";

export default function CreateProductForm() {
  const router = useRouter();

  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});

  const [preview, setPreview] = useState(null);

  // Lấy danh mục và thương hiệu từ API
  useEffect(() => {
    let ignore = false;

    async function loadData() {
      try {
        const [categoryRes, brandRes] =
          await Promise.all([
            catalogService.getCategories(),
            catalogService.getBrands(),
          ]);

        if (ignore) return;

        // Đưa danh mục cha và con vào cùng danh sách
        const categoryList =
          categoryRes.data.data.flatMap((parent) => [
            parent,

            ...(parent.children ?? []).map((child) => ({
              ...child,
              name: `— ${child.name}`,
            })),
          ]);

        setCategories(categoryList);
        setBrands(brandRes.data.data);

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

    loadData();

    return () => {
      ignore = true;
    };
  }, []);

  // Dọn đường dẫn ảnh xem trước
  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  // Xem trước hình ảnh
  function handleFileChange(e) {
    const file = e.target.files[0];

    setPreview(
      file ? URL.createObjectURL(file) : null
    );
  }

  // Thêm sản phẩm
  async function handleSubmit(e) {
    e.preventDefault();

    if (saving) return;

    const formData = new FormData(e.currentTarget);

    // Xử lý checkbox
    formData.set(
      "status",
      formData.has("status") ? "1" : "0"
    );

    formData.set(
      "is_featured",
      formData.has("is_featured") ? "1" : "0"
    );

    // Kiểm tra ảnh
    const image = formData.get("image");

    if (!image || image.size === 0) {
      formData.delete("image");
    }

    setSaving(true);
    setError("");
    setErrors({});

    try {
      // Gửi dữ liệu sang Laravel
      await productService.create(formData);

      // Quay lại danh sách
      router.push("/admin/products?success=created");

    } catch (err) {
      setError(getErrorMessage(err));
      setErrors(getFieldErrors(err));
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <p className="py-6 text-center">
        Đang tải dữ liệu...
      </p>
    );
  }

  return (
    <div>
      <Alert type="error">{error}</Alert>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-lg border bg-white p-6"
      >
        <div className="grid gap-4 md:grid-cols-2">

          {/* Tên sản phẩm */}
          <Field label="Tên sản phẩm" error={errors.name}>
            <input
              name="name"
              className="input"
              required
            />
          </Field>

          {/* Slug */}
          <Field label="Slug" error={errors.slug}>
            <input
              name="slug"
              className="input"
              placeholder="Tự tạo nếu để trống"
            />
          </Field>

          {/* Danh mục */}
          <Field
            label="Danh mục"
            error={errors.category_id}
          >
            <select
              name="category_id"
              className="input"
              required
              defaultValue=""
            >
              <option value="">
                -- Chọn danh mục --
              </option>

              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </Field>

          {/* Thương hiệu */}
          <Field
            label="Thương hiệu"
            error={errors.brand_id}
          >
            <select
              name="brand_id"
              className="input"
              required
              defaultValue=""
            >
              <option value="">
                -- Chọn thương hiệu --
              </option>

              {brands.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </Field>

          {/* SKU */}
          <Field label="Mã SKU" error={errors.sku}>
            <input
              name="sku"
              className="input"
            />
          </Field>

          {/* Số lượng */}
          <Field
            label="Số lượng tồn"
            error={errors.stock_quantity}
          >
            <input
              name="stock_quantity"
              type="number"
              min="0"
              defaultValue="0"
              className="input"
              required
            />
          </Field>

          {/* Kích thước */}
          <Field label="Kích thước" error={errors.size}>
            <input
              name="size"
              placeholder="Ví dụ: XL"
              className="input"
            />
          </Field>

          {/* Màu sắc */}
          <Field label="Màu sắc" error={errors.color}>
            <input
              name="color"
              placeholder="Ví dụ: Đen"
              className="input"
            />
          </Field>

          {/* Giá bán */}
          <Field label="Giá bán" error={errors.price}>
            <input
              type="number"
              name="price"
              min="0"
              className="input"
              required
            />
          </Field>

          {/* Giá khuyến mãi */}
          <Field
            label="Giá khuyến mãi"
            error={errors.sale_price}
          >
            <input
              type="number"
              name="sale_price"
              min="0"
              className="input"
            />
          </Field>

        </div>

        {/* Mô tả */}
        <Field
          label="Mô tả sản phẩm"
          error={errors.description}
        >
          <textarea
            name="description"
            rows={4}
            className="input"
          />
        </Field>

        {/* Hình ảnh */}
        <Field
          label="Ảnh đại diện"
          error={errors.image}
        >
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleFileChange}
            className="input"
          />
        </Field>

        {/* Xem trước ảnh */}
        {preview && (
          <img
            src={preview}
            alt="Ảnh xem trước"
            className="h-32 w-32 rounded-lg border object-cover"
          />
        )}

        {/* Trạng thái */}
        <div className="flex gap-6 text-sm">

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="is_featured"
            />
            Sản phẩm nổi bật
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="status"
              defaultChecked
            />
            Hiển thị
          </label>

        </div>

        {/* Nút thao tác */}
        <div className="flex gap-3">
          <button
            type="submit"
            disabled={saving}
            className="btn disabled:opacity-50"
          >
            {saving ? "Đang lưu..." : "Thêm sản phẩm"}
          </button>

          <Link
            href="/admin/products"
            className="btn-outline"
          >
            Quay lại
          </Link>
        </div>
      </form>
    </div>
  );
}