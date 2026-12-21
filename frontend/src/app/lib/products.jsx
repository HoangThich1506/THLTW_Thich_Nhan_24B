import { products, categories, brands } from "@/data/mock";

export function getProductById(id) {
    return products.find(
        (product) => String(product.id) === String(id)
    );
}

export function getCategoryName(id) {
    return categories.find(
        (category) => String(category.id) === String(id)
    )?.name ?? "—";
}

export function getBrandName(id) {
    return brands.find(
        (brand) => String(brand.id) === String(id)
    )?.name ?? "—";
}