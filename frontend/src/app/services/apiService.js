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
// ==============================
// SERVICE QUẢN LÝ DANH MỤC
// ==============================

export const categoryService = {

  // Lấy danh sách quản trị
  getAll(params = {}) {
    return api.get("/admin/categories", {
      params,
    });
  },

  // Lấy chi tiết danh mục
  getById(id) {
    return api.get(`/categories/${id}`);
  },

  // Thêm danh mục
  create(data) {
    return api.post("/categories", data);
  },

  // Sửa danh mục
  update(id, data) {
    return api.put(`/categories/${id}`, data);
  },

  // Xóa mềm
  remove(id) {
    return api.delete(`/categories/${id}`);
  },

  // Danh sách thùng rác
  getTrashed() {
    return api.get("/categories/trash");
  },

  // Phục hồi
  restore(id) {
    return api.patch(`/categories/${id}/restore`);
  },

  // Xóa vĩnh viễn
  forceDelete(id) {
    return api.delete(`/categories/${id}/force`);
  },
};
// ==============================
// SERVICE QUẢN LÝ THƯƠNG HIỆU
// ==============================

export const brandService = {
  
  getAll(params = {}) {
    return api.get("/brands", { params });
  },

  getById(id) {
    return api.get(`/brands/${id}`);
  },

  create(data) {
    return api.post("/brands", data);
  },

  update(id, data) {
    return api.put(`/brands/${id}`, data);
  },

  remove(id) {
    return api.delete(`/brands/${id}`);
  },

  getTrashed() {
    return api.get("/brands/trash");
  },

  restore(id) {
    return api.patch(`/brands/${id}/restore`);
  },

  forceDelete(id) {
    return api.delete(`/brands/${id}/force`);
  },
};