export async function getProducts() {
  try {
    const response = await fetch("https://dummyjson.com/products");

    if (!response.ok) throw new Error("Products not loaded");

    const data = await response.json();
    const products = data.products.map((product) => ({
      ...product,
      rating: Math.round((1 + Math.random() * 4) * 10) / 10,
      reviewCount: Math.floor(50 + Math.random() * 950),
    }));

    return products;
  } catch (error) {
    console.error("An error occurred.", error);
  }
}
