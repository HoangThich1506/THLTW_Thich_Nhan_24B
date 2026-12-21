import { products } from "@/data/mock";

const currency = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });

export default function ProductsPage() {
  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="mb-5 text-2xl font-bold">Danh sách sản phẩm</h1>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-100">
            <tr>{["Mã", "Tên sản phẩm", "Giá bán", "Tồn kho"].map((label) => (
              <th key={label} scope="col" className="p-3">{label}</th>
            ))}</tr>
          </thead>
          <tbody>{products.map((product) => (
            <tr key={product.id} className="border-b">
              <td className="p-3">{product.sku}</td>
              <td className="p-3">{product.name}</td>
              <td className="p-3">{currency.format(product.sale_price ?? product.price)}</td>
              <td className="p-3">{product.quantity}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </main>
  );
}
