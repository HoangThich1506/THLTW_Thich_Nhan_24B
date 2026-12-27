"use client";

import { useState } from "react";

export default function DemoForm({
  children,
  className = "",
  message = "Đã ghi nhận (dữ liệu tĩnh).",
  onSave,
}) {
  const [done, setDone] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    if (onSave) {
      const formData = new FormData(e.currentTarget);

      if (onSave(formData) === false) {
        setDone(false);
        return;
      }

      e.currentTarget.reset();
    }

    setDone(true);
  }

  return (
    <form onSubmit={handleSubmit} className={className}>
      {done && (
        <p className="mb-4 rounded-md bg-green-50 px-3 py-2 text-sm text-green-700">
          {message}
        </p>
      )}

      {children}
    </form>
  );
}