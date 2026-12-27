
import {
  products,
  categories,
  brands,
} from "@/app/data/mock";

// Export dữ liệu để các trang Admin sử dụng
export { products, categories, brands };

// Lấy sản phẩm theo ID
export function getProductById(id) {
  return products.find(
    (item) => Number(item.id) === Number(id)
  );
}

// Lấy tên danh mục
export function getCategoryName(categoryId) {
  const category = categories.find(
    (item) => Number(item.id) === Number(categoryId)
  );

  return category?.name || "Không xác định";
}

// Lấy tên thương hiệu
export function getBrandName(brandId) {
  const brand = brands.find(
    (item) => Number(item.id) === Number(brandId)
  );

  return brand?.name || "Không xác định";
}
