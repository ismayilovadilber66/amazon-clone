export async function getProducts() {
  try {
    const response = await fetch("https://dummyjson.com/products");

    if (!response.ok) throw new Error("Products not loaded");

    const data = await response.json();
    const products = data.products;
    return products;
  } catch (error) {
    console.error("An error occurred.", error);
  }
}
