export const categories = [
  { id: 1, parent_id: null, name: "Áo thun", slug: "ao-thun", status: 1 },
  { id: 2, parent_id: null, name: "Áo sơ mi", slug: "ao-so-mi", status: 1 },
  { id: 3, parent_id: null, name: "Quần jeans", slug: "quan-jeans", status: 1 },
  { id: 4, parent_id: null, name: "Áo khoác", slug: "ao-khoac", status: 1 },
];

export const brands = [
  { id: 1, name: "Mộc Studio", slug: "moc-studio", status: 1 },
  { id: 2, name: "Phố Denim", slug: "pho-denim", status: 1 },
  { id: 3, name: "Nắng Wear", slug: "nang-wear", status: 1 },
  { id: 4, name: "Gió Atelier", slug: "gio-atelier", status: 1 },
];

export const products = [
  // Áo thun
  {
    id: 1, category_id: 1, brand_id: 1, sku: "AT001",
    name: "Áo thun trắng cổ tròn", slug: "ao-thun-trang-co-tron",
    price: 150000, sale_price: 129000, quantity: 32,
    thumbnail: null, short_description: "Cotton trắng, cổ bo, dáng vừa.",
    is_featured: 1, status: 1,
  },
  {
    id: 2, category_id: 1, brand_id: 3, sku: "AT002",
    name: "Áo thun đen dáng rộng", slug: "ao-thun-den-dang-rong",
    price: 185000, sale_price: null, quantity: 24,
    thumbnail: null, short_description: "Áo đen trơn, vai rơi, tay lỡ.",
    is_featured: 0, status: 1,
  },
  {
    id: 3, category_id: 1, brand_id: 1, sku: "AT003",
    name: "Áo thun sọc xanh kem", slug: "ao-thun-soc-xanh-kem",
    price: 195000, sale_price: 159000, quantity: 8,
    thumbnail: null, short_description: "Sọc ngang xanh rêu trên nền kem.",
    is_featured: 1, status: 1,
  },
  {
    id: 4, category_id: 1, brand_id: 3, sku: "AT004",
    name: "Áo thun nâu túi ngực", slug: "ao-thun-nau-tui-nguc",
    price: 169000, sale_price: null, quantity: 0,
    thumbnail: null, short_description: "Cotton nâu cà phê, túi nhỏ bên ngực trái.",
    is_featured: 0, status: 1,
  },

  // Áo sơ mi
  {
    id: 5, category_id: 2, brand_id: 4, sku: "SM001",
    name: "Sơ mi linen màu be", slug: "so-mi-linen-mau-be",
    price: 329000, sale_price: 289000, quantity: 18,
    thumbnail: null, short_description: "Linen màu be, tay dài, cổ bẻ.",
    is_featured: 1, status: 1,
  },
  {
    id: 6, category_id: 2, brand_id: 1, sku: "SM002",
    name: "Sơ mi trắng Oxford", slug: "so-mi-trang-oxford",
    price: 310000, sale_price: null, quantity: 21,
    thumbnail: null, short_description: "Vải Oxford trắng, cổ cài nút, dáng suông.",
    is_featured: 0, status: 1,
  },
  {
    id: 7, category_id: 2, brand_id: 3, sku: "SM003",
    name: "Sơ mi caro xanh navy", slug: "so-mi-caro-xanh-navy",
    price: 275000, sale_price: 239000, quantity: 11,
    thumbnail: null, short_description: "Caro xanh navy, tay dài, hai túi ngực.",
    is_featured: 0, status: 1,
  },
  {
    id: 8, category_id: 2, brand_id: 4, sku: "SM004",
    name: "Sơ mi cổ tàu màu kem", slug: "so-mi-co-tau-mau-kem",
    price: 295000, sale_price: null, quantity: 6,
    thumbnail: null, short_description: "Sơ mi cổ tàu, tay ngắn, gấu áo xẻ nhẹ.",
    is_featured: 0, status: 0,
  },

  // Quần jeans
  {
    id: 9, category_id: 3, brand_id: 2, sku: "QJ001",
    name: "Quần jeans xanh ống suông", slug: "quan-jeans-xanh-ong-suong",
    price: 399000, sale_price: 349000, quantity: 26,
    thumbnail: null, short_description: "Denim xanh vừa, lưng cao, ống suông.",
    is_featured: 1, status: 1,
  },
  {
    id: 10, category_id: 3, brand_id: 2, sku: "QJ002",
    name: "Quần jeans đen ống đứng", slug: "quan-jeans-den-ong-dung",
    price: 385000, sale_price: null, quantity: 14,
    thumbnail: null, short_description: "Jeans đen trơn, ống đứng, năm túi.",
    is_featured: 0, status: 1,
  },
  {
    id: 11, category_id: 3, brand_id: 3, sku: "QJ003",
    name: "Quần jeans xanh nhạt ống rộng", slug: "quan-jeans-xanh-nhat-ong-rong",
    price: 425000, sale_price: 379000, quantity: 5,
    thumbnail: null, short_description: "Denim xanh bạc, ống rộng từ hông xuống gấu.",
    is_featured: 0, status: 1,
  },
  {
    id: 12, category_id: 3, brand_id: 2, sku: "QJ004",
    name: "Quần short jeans xám", slug: "quan-short-jeans-xam",
    price: 265000, sale_price: null, quantity: 0,
    thumbnail: null, short_description: "Short denim xám, gấu gập, dài trên gối.",
    is_featured: 0, status: 1,
  },

  // Áo khoác
  {
    id: 13, category_id: 4, brand_id: 2, sku: "AK001",
    name: "Áo khoác denim xanh đậm", slug: "ao-khoac-denim-xanh-dam",
    price: 549000, sale_price: 489000, quantity: 13,
    thumbnail: null, short_description: "Denim xanh đậm, nút kim loại, hai túi ngực.",
    is_featured: 1, status: 1,
  },
  {
    id: 14, category_id: 4, brand_id: 4, sku: "AK002",
    name: "Áo khoác gió xanh rêu", slug: "ao-khoac-gio-xanh-reu",
    price: 459000, sale_price: null, quantity: 17,
    thumbnail: null, short_description: "Áo gió mỏng, có mũ và dây rút ở gấu.",
    is_featured: 0, status: 1,
  },
  {
    id: 15, category_id: 4, brand_id: 1, sku: "AK003",
    name: "Áo cardigan xám tro", slug: "ao-cardigan-xam-tro",
    price: 365000, sale_price: 319000, quantity: 9,
    thumbnail: null, short_description: "Len dệt gân, cổ chữ V, hàng nút phía trước.",
    is_featured: 0, status: 1,
  },
  {
    id: 16, category_id: 4, brand_id: 4, sku: "AK004",
    name: "Áo bomber màu cát", slug: "ao-bomber-mau-cat",
    price: 595000, sale_price: null, quantity: 4,
    thumbnail: null, short_description: "Bomber kaki màu cát, cổ và cổ tay bo thun.",
    is_featured: 0, status: 0,
  },
];

// Thành viên mẫu
export const members = [
  {
    id: 1, full_name: "Nguyễn Văn An", email: "an@example.com",
    phone: "0901234567", status: 1, created_at: "2026-08-01T08:00:00",
  },
  {
    id: 2, full_name: "Trần Thị Bình", email: "binh@example.com",
    phone: "0912345678", status: 1, created_at: "2026-08-05T10:30:00",
  },
  {
    id: 3, full_name: "Lê Minh Châu", email: "chau@example.com",
    phone: "0923456789", status: 0, created_at: "2026-08-12T14:15:00",
  },
  {
    id: 4, full_name: "Phạm Quốc Dũng", email: "dung@example.com",
    phone: "0934567890", status: 1, created_at: "2026-09-02T09:45:00",
  },
  {
    id: 5, full_name: "Võ Thu Hà", email: "ha@example.com",
    phone: "0945678901", status: 1, created_at: "2026-09-10T16:20:00",
  },
  {
    id: 6, full_name: "Đặng Gia Huy", email: "huy@example.com",
    phone: "0956789012", status: 1, created_at: "2026-09-18T11:05:00",
  },
];

// Số status của đơn hàng là vị trí trong mảng, bắt đầu từ 0.
export const ORDER_STATUS = [
  "Chờ xác nhận",
  "Đã xác nhận",
  "Đang giao",
  "Hoàn tất",
  "Đã hủy",
];

export const orders = [
  {
    id: 1, order_code: "DH20260920001",
    receiver_name: "Nguyễn Văn An", receiver_phone: "0901234567",
    total: 478000, payment_method: "COD", status: 3,
    created_at: "2026-09-20T09:15:00",
  },
  {
    id: 2, order_code: "DH20260921002",
    receiver_name: "Trần Thị Bình", receiver_phone: "0912345678",
    total: 289000, payment_method: "banking", status: 2,
    created_at: "2026-09-21T14:02:00",
  },
  {
    id: 3, order_code: "DH20260922003",
    receiver_name: "Lê Minh Châu", receiver_phone: "0923456789",
    total: 370000, payment_method: "COD", status: 1,
    created_at: "2026-09-22T10:40:00",
  },
  {
    id: 4, order_code: "DH20260922004",
    receiver_name: "Phạm Quốc Dũng", receiver_phone: "0934567890",
    total: 239000, payment_method: "momo", status: 4,
    created_at: "2026-09-22T16:25:00",
  },
  {
    id: 5, order_code: "DH20260923005",
    receiver_name: "Võ Thu Hà", receiver_phone: "0945678901",
    total: 319000, payment_method: "COD", status: 0,
    created_at: "2026-09-23T08:05:00",
  },
  {
    id: 6, order_code: "DH20260924006",
    receiver_name: "Đặng Gia Huy", receiver_phone: "0956789012",
    total: 489000, payment_method: "banking", status: 0,
    created_at: "2026-09-24T19:30:00",
  },
];

// price là đơn giá của một chiếc, tính bằng đồng.
export const cartItems = [
  { product_id: 1, quantity: 2, price: 129000 }, // Áo thun trắng cổ tròn
  { product_id: 9, quantity: 1, price: 349000 }, // Quần jeans xanh ống suông
];

// Trang shop tìm sản phẩm đang hiển thị theo slug.
export function getProductBySlug(slug) {
  return products.find((product) => product.slug === slug && product.status === 1);
}

// Trang admin tìm theo ID, kể cả sản phẩm đang ẩn.
export function getProductById(id) {
  return products.find((product) => product.id === Number(id));
}

export function getCategoryName(id) {
  return categories.find((category) => category.id === Number(id))?.name ?? "—";
}

export function getBrandName(id) {
  return brands.find((brand) => brand.id === Number(id))?.name ?? "—";
}

export function getCartLines() {
  return cartItems.map((item) => ({
    ...item,
    product: getProductById(item.product_id),
    subtotal: item.price * item.quantity,
  }));
}

