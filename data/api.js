let products = [];

export function getProduct(productId) {
  const matchingProduct = products.find((product) => product.id === productId);

  return matchingProduct;
}

const CATEGORIES = [
  "mens-shirts",
  "mens-shoes",
  "womens-dresses",
  "womens-shoes",
  "tops",
  "watches",
  "bags",
  "jewellery",
  "sunglasses",
  "home-decoration",
  "furniture",
  "kitchen-accessories",
  "lighting",
];

export async function getProducts() {
  try {
    const promises = CATEGORIES.map(async (cat) => {
      const response = await fetch(
        `https://dummyjson.com/products/category/${cat}`,
      );

      if (!response.ok) throw new Error(`${cat} category not loaded`);
      const data = await response.json();
      return data.products;
    });

    const results = await Promise.all(promises);

    products = results.flatMap((categoryProducts) =>
      categoryProducts.map((product) => ({
        ...product,
        rating: Math.round((1 + Math.random() * 4) * 10) / 10,
        reviewCount: Math.floor(50 + Math.random() * 950),
      })),
    );

    return products;
  } catch (error) {
    console.error("An error occurred.", error);
    return [];
  }
}
