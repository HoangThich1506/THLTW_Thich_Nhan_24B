import DemoForm from "@/app/components/ui/DemoForm";
import Field from "@/app/components/ui/Field";

export default function CategoryForm({
  categories,
  editing,
  onSave,
  onCancel,
}) {
  const parents = categories.filter(
    (c) => !c.parent_id && c.id !== editing?.id
  );

  return (
    <DemoForm
      key={editing?.id ?? "new"}
      onSave={onSave}
      className="space-y-4 rounded-lg border bg-white p-5"
    >
      <h2 className="font-semibold">
        {editing ? "Sửa danh mục" : "Thêm danh mục"}
      </h2>

      <Field label="Tên danh mục">
        <input
          name="name"
          defaultValue={editing?.name ?? ""}
          required
          className="input"
        />
      </Field>

      <Field label="Slug">
        <input
          name="slug"
          defaultValue={editing?.slug ?? ""}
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
          <option value="">-- Danh mục gốc --</option>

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
          <button
            type="button"
            className="btn-outline"
            onClick={onCancel}
          >
            Hủy
          </button>
        )}
      </div>
    </DemoForm>
  );
}