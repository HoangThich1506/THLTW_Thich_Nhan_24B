"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import api, { getErrorMessage } from "@/app/lib/axios";

import Field from "@/app/components/ui/Field";
import Alert from "@/app/components/ui/Alert";

export default function LoginPage() {
  const router = useRouter();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    try {
      setLoading(true);
      setError("");

      const res = await api.post("/auth/login", {
        email: formData.get("email"),
        password: formData.get("password"),
      });

      // Lưu token
      sessionStorage.setItem("token", res.data.token);

      // Chuyển sang trang danh mục
      router.push("/admin/categories");

    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleLogin}
      className="w-full max-w-md space-y-4 rounded-lg bg-white p-6 shadow"
    >
      <h1 className="text-xl font-bold">
        Đăng nhập quản trị
      </h1>

      <Alert type="error">{error}</Alert>

      <Field label="Email">
        <input
          type="email"
          name="email"
          required
          className="input"
        />
      </Field>

      <Field label="Mật khẩu">
        <input
          type="password"
          name="password"
          required
          className="input"
        />
      </Field>

      <button
        type="submit"
        disabled={loading}
        className="btn w-full"
      >
        {loading ? "Đang đăng nhập..." : "Đăng nhập"}
      </button>
    </form>
  );
}