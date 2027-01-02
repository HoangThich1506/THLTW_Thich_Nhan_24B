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

import { flattenCategories } from "@/app/lib/category";

import Field from "@/app/components/ui/Field";
import Alert from "@/app/components/ui/Alert";

export default function ProductForm({ productId }) {

  // Kiểm tra thêm hay sửa
  const isEdit = Boolean(productId);

  const router = useRouter();

  // Dữ liệu sản phẩm
  const [product, setProduct] = useState(null);

  // Danh sách danh mục và thương hiệu
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  // Trạng thái tải và lưu dữ liệu
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Thông báo lỗi
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});

  // Ảnh xem trước
  const [preview, setPreview] = useState(null);

  // ==============================
  // 1. LẤY DỮ LIỆU TỪ API
  // ==============================

  useEffect(() => {
    let ignore = false;

    // Lấy danh mục và thương hiệu
    const requests = [
      catalogService.getCategories(),
      catalogService.getBrands(),
    ];

    // Nếu đang sửa thì lấy thêm thông tin sản phẩm
    if (isEdit) {
      requests.push(
        productService.getById(productId)
      );
    }

    // Gọi các API cùng lúc
    Promise.all(requests)
      .then(([categoryRes, brandRes, productRes]) => {

        if (ignore) return;

        // Lưu danh mục
        setCategories(
          flattenCategories(categoryRes.data.data)
        );

        // Lưu thương hiệu
        setBrands(brandRes.data.data);

        // Lưu sản phẩm cần sửa
        if (productRes) {
          setProduct(productRes.data.data);
        }
      })
      .catch((err) => {
        if (!ignore) {
          setError(getErrorMessage(err));
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, [isEdit, productId]);

  // ==============================
  // 2. XỬ LÝ HÌNH ẢNH
  // ==============================

  function handleFileChange(e) {
    const file = e.target.files[0];

    if (file) {
      setPreview(URL.createObjectURL(file));
    } else {
      setPreview(null);
    }
  }

  // Giải phóng ảnh tạm
  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  // ==============================
  // 3. THÊM VÀ SỬA SẢN PHẨM
  // ==============================

  async function handleSubmit(e) {
    e.preventDefault();

    if (saving) return;

    // Lấy toàn bộ dữ liệu form
    const formData = new FormData(e.currentTarget);

    // Xử lý checkbox sản phẩm nổi bật
    formData.set(
      "is_featured",
      formData.has("is_featured") ? "1" : "0"
    );

    // Xử lý checkbox trạng thái
    formData.set(
      "status",
      formData.has("status") ? "1" : "0"
    );

    // Nếu không chọn ảnh mới thì bỏ trường image
    const file = formData.get("image");

    if (!file || file.size === 0) {
      formData.delete("image");
    }

    // Bắt đầu lưu
    setSaving(true);
    setError("");
    setErrors({});

    try {
      // Sửa sản phẩm
      if (isEdit) {
        await productService.update(
          productId,
          formData
        );
      } else {
        // Thêm sản phẩm
        await productService.create(formData);
      }

      // Quay về danh sách sản phẩm
      router.push(
        `/admin/products?success=${
          isEdit ? "updated" : "created"
        }`
      );

    } catch (err) {

      // Lỗi chung
      setError(getErrorMessage(err));

      // Lỗi từng trường
      setErrors(getFieldErrors(err));

      setSaving(false);
    }
  }

  // ==============================
  // 4. KIỂM TRA TRẠNG THÁI
  // ==============================

  if (loading) {
    return (
      <p className="py-6 text-center text-gray-500">
        Đang tải dữ liệu...
      </p>
    );
  }

  if (isEdit && !product) {
    return (
      <Alert type="error">
        {error || "Không tìm thấy sản phẩm."}
      </Alert>
    );
  }

  // Dữ liệu mặc định
  const p = product ?? {};

  // ==============================
  // 5. GIAO DIỆN FORM
  // ==============================

  return (
    <div>

      {/* Thông báo lỗi */}
      <Alert type="error">
        {error}
      </Alert>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-lg border bg-white p-6"
      >

        <div className="grid gap-4 md:grid-cols-2">

          {/* Tên sản phẩm */}
          <Field
            label="Tên sản phẩm *"
            error={errors.name}
          >
            <input
              name="name"
              defaultValue={p.name ?? ""}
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
              defaultValue={p.slug ?? ""}
              placeholder="Tự tạo nếu để trống"
              className="input"
            />
          </Field>

          {/* Danh mục */}
          <Field
            label="Danh mục *"
            error={errors.category_id}
          >
            <select
              name="category_id"
              defaultValue={p.category_id ?? ""}
              required
              className="input"
            >
              <option value="">
                -- Chọn danh mục --
              </option>

              {categories.map((c) => (
                <option
                  key={c.id}
                  value={c.id}
                >
                  {c.label}
                </option>
              ))}
            </select>
          </Field>

          {/* Thương hiệu */}
          <Field
            label="Thương hiệu *"
            error={errors.brand_id}
          >
            <select
              name="brand_id"
              defaultValue={p.brand_id ?? ""}
              required
              className="input"
            >
              <option value="">
                -- Chọn thương hiệu --
              </option>

              {brands.map((b) => (
                <option
                  key={b.id}
                  value={b.id}
                >
                  {b.name}
                </option>
              ))}
            </select>
          </Field>

          {/* Mã SKU */}
          <Field
            label="Mã SKU"
            error={errors.sku}
          >
            <input
              name="sku"
              defaultValue={p.sku ?? ""}
              className="input"
            />
          </Field>

          {/* Số lượng tồn */}
          <Field
            label="Số lượng tồn *"
            error={errors.stock_quantity}
          >
            <input
              type="number"
              name="stock_quantity"
              min="0"
              defaultValue={p.stock_quantity ?? 0}
              required
              readOnly={isEdit}
              className="input"
            />
          </Field>

          {/* Kích thước và màu sắc khi thêm */}
          {!isEdit && (
            <>
              <Field
                label="Kích thước"
                error={errors.size}
              >
                <input
                  name="size"
                  placeholder="Ví dụ: XL"
                  className="input"
                />
              </Field>

              <Field
                label="Màu sắc"
                error={errors.color}
              >
                <input
                  name="color"
                  placeholder="Ví dụ: Đen"
                  className="input"
                />
              </Field>
            </>
          )}

          {/* Giá bán */}
          <Field
            label="Giá bán *"
            error={errors.price}
          >
            <input
              type="number"
              name="price"
              min="0"
              step="0.01"
              defaultValue={p.price ?? ""}
              required
              className="input"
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
              step="0.01"
              defaultValue={p.sale_price ?? ""}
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
            defaultValue={p.description ?? ""}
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

        {/* Hiển thị ảnh */}
        {(preview || p.image) && (
          <img
            src={preview || p.image}
            alt="Ảnh sản phẩm"
            className="h-32 w-32 rounded-lg border object-cover"
          />
        )}

        {/* Checkbox */}
        <div className="flex flex-wrap gap-6 text-sm">

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="is_featured"
              defaultChecked={Boolean(p.is_featured)}
            />

            Sản phẩm nổi bật
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="status"
              defaultChecked={
                isEdit ? Boolean(p.status) : true
              }
            />

            Hiển thị
          </label>

        </div>

        {/* Nút thêm và sửa */}
        <div className="flex gap-3">

          <button
            type="submit"
            disabled={saving}
            className="btn disabled:opacity-50"
          >
            {saving
              ? "Đang lưu..."
              : isEdit
              ? "Cập nhật"
              : "Thêm sản phẩm"}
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