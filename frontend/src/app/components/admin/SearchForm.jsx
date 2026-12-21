export default function SearchForm({
  action,
  defaultValue = "",
  placeholder = "Tìm kiếm...",
}) {
  return (
    <form action={action} className="mb-4 flex gap-2">
      <input
        name="q"
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="input max-w-xs"
      />

      <button type="submit" className="btn-outline">
        Tìm kiếm
      </button>
    </form>
  );
}