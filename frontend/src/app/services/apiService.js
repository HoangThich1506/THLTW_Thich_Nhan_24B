import api from "@/app/lib/axios";

const productUrl = "/products";

export const productService = {
  // Lấy danh sách sản phẩm
  getAll(params = {}) {
    return api.get(productUrl, { params });
  },

  // Lấy chi tiết sản phẩm
  getById(id) {
    return api.get(`${productUrl}/${id}`);
  },

  // Thêm sản phẩm
  create(data) {
    return api.post(productUrl, data);
  },

  // Cập nhật sản phẩm
  update(id, data) {
    if (data instanceof FormData) {
      data.append("_method", "PUT");
      return api.post(`${productUrl}/${id}`, data);
    }

    return api.put(`${productUrl}/${id}`, data);
  },

  // Xóa mềm sản phẩm
  remove(id) {
    return api.delete(`${productUrl}/${id}`);
  },

  // Lấy sản phẩm trong thùng rác
  getTrashed(params = {}) {
    return api.get(`${productUrl}/trash`, { params });
  },

  // Khôi phục sản phẩm
  restore(id) {
    return api.patch(`${productUrl}/${id}/restore`);
  },

  // Xóa vĩnh viễn
  forceDelete(id) {
    return api.delete(`${productUrl}/${id}/force`);
  },
  
};
// Lấy danh mục và thương hiệu từ Laravel
export const catalogService = {
  getCategories: () =>
    api.get("/categories", {
      params: {
        per_page: 100,
      },
    }),

  getBrands: () =>
    api.get("/brands", {
      params: {
        per_page: 100,
      },
    }),
};