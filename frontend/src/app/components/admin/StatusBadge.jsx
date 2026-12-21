export default function StatusBadge({ status }) {
  const isActive = status === 1;

  return (
    <span
      className={`rounded-full px-2 py-1 text-xs font-medium ${
        isActive
          ? "bg-green-100 text-green-700"
          : "bg-gray-200 text-gray-600"
      }`}
    >
      {isActive ? "Hiển thị" : "Ẩn"}
    </span>
  );
}