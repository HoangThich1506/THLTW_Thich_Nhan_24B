import Link from "next/link";

import { categories, brands } from "@/app/data/mock";

import DemoForm from "@/app/components/ui/DemoForm";
import Field from "@/app/components/ui/Field";

export default function ProductForm({ product }) {
  const p = product ?? {};
  const isEdit = Boolean(product);

  return (
    <DemoForm
      className="space-y-4 rounded-lg border bg-white p-6"
      message={
        isEdit
          ? "Đã lưu thay đổi (dữ liệu tĩnh)."
          : "Đã thêm sản phẩm (dữ liệu tĩnh)."
      }
    >
      <div className="grid gap-4 md:grid-cols-2">

        {/* Tên sản phẩm */}
        <Field label="Tên sản phẩm">
          <input
            name="name"
            defaultValue={p.name}
            required
            className="input"
          />
        </Field>

        {/* Slug */}
        <Field label="Slug">
          <input
            name="slug"
            defaultValue={p.slug}
            className="input"
          />
        </Field>

        {/* Danh mục */}
        <Field label="Danh mục">
          <select
            name="category_id"
            defaultValue={p.category_id ?? ""}
            required
            className="input"
          >
            <option value="">
              -- Chọn danh mục --
            </option>

            {categories.map((category) => (
              <option
                key={category.id}
                value={category.id}
              >
                {category.name}
              </option>
            ))}
          </select>
        </Field>

        {/* Thương hiệu */}
        <Field label="Thương hiệu">
          <select
            name="brand_id"
            defaultValue={p.brand_id ?? ""}
            className="input"
          >
            <option value="">
              -- Chọn thương hiệu --
            </option>

            {brands.map((brand) => (
              <option
                key={brand.id}
                value={brand.id}
              >
                {brand.name}
              </option>
            ))}
          </select>
        </Field>

        {/* SKU */}
        <Field label="SKU">
          <input
            name="sku"
            defaultValue={p.sku}
            className="input"
          />
        </Field>

        {/* Số lượng */}
        <Field label="Số lượng tồn">
          <input
            type="number"
            name="quantity"
            min={0}
            defaultValue={p.quantity ?? 0}
            className="input"
          />
        </Field>

        {/* Giá */}
        <Field label="Giá bán">
          <input
            type="number"
            name="price"
            min={0}
            defaultValue={p.price}
            required
            className="input"
          />
        </Field>

        {/* Giá khuyến mãi */}
        <Field label="Giá khuyến mãi">
          <input
            type="number"
            name="sale_price"
            min={0}
            defaultValue={p.sale_price ?? ""}
            className="input"
          />
        </Field>
      </div>

      {/* Mô tả */}
      <Field label="Mô tả ngắn">
        <textarea
          name="short_description"
          rows={3}
          defaultValue={p.short_description}
          className="input"
        />
      </Field>

      {/* Ảnh */}
      <Field label="Ảnh đại diện">
        <input
          type="file"
          name="thumbnail"
          accept="image/*"
          className="input"
        />
      </Field>

      {/* Trạng thái */}
      <div className="flex flex-wrap gap-6 text-sm">

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="is_featured"
            defaultChecked={p.is_featured === 1}
          />
          Sản phẩm nổi bật
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="status"
            defaultChecked={p.status !== 0}
          />
          Hiển thị
        </label>

      </div>

      {/* Buttons */}
      <div className="flex gap-2">
        <button className="btn">
          {isEdit ? "Cập nhật" : "Thêm mới"}
        </button>

        <Link
          href="/admin/products"
          className="btn-outline"
        >
          Quay lại
        </Link>
      </div>
    </DemoForm>
  );
}