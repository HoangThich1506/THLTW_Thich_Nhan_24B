export default function ProductThumbCell({ product }) {
  if (!product.image) {
    return (
      <div className="flex h-12 w-12 items-center justify-center rounded bg-gray-100 text-xs text-gray-400">
        No image
      </div>
    );
  }

  return (
    <img
      src={product.image}
      alt={product.name}
      className="h-12 w-12 rounded object-cover"
    />
  );
}