import axios from "axios";

// Cấu hình Axios dùng chung
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,

  headers: {
    Accept: "application/json",
  },

  timeout: 10000,
});
// Tự động gửi token khi gọi API
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = sessionStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});
export default api;

// Lấy thông báo lỗi từ Axios
export function getErrorMessage(error) {
  if (error.response) {
    return (
      error.response.data?.message ||
      `Lỗi ${error.response.status}`
    );
  }

  return "Không kết nối được API. Kiểm tra backend Laravel đã chạy chưa.";
}

// Xử lý lỗi validation 422 của Laravel
export function getFieldErrors(error) {
  const errors = error.response?.data?.errors || {};

  return Object.fromEntries(
    Object.entries(errors).map(([field, messages]) => [
      field,
      messages[0],
    ])
  );
}