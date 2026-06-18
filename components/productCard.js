import { getProducts } from "../data/api.js";

export async function renderProductsPage() {
  const products = await getProducts();

  if (!products) return;

  const params = new URLSearchParams(window.location.search);
  const searchTerm = (params.get("search") || "").trim().toLowerCase();

  const filteredProducts = searchTerm
    ? products.filter((product) =>
        product.title.toLowerCase().includes(searchTerm),
      )
    : products;

  let productsHTML = "";

  if (filteredProducts.length === 0) {
    productsHTML = `
      <p class="products-grid__not-found">
        No products found for "${searchTerm}".
      </p>
    `;
  } else {
    filteredProducts.forEach((product) => {
      productsHTML += `
      <article class="product-card js-product-card">
        <div class="product-card__image-container">
          <img class="product-card__image" 
          src="${product.thumbnail}"
          alt="${product.title}">
        </div>

        <div class="product-card__info">
          <h2 class="product-card__name">
            ${product.title}
          </h2>
        

          <div class="product-card__rating">
            <span class="product-card__stars">
            ${getStarsHTML(product.rating)}
            </span>

            <span class="product-card__rating-count">
              ${product.reviewCount}
            </span>
          </div>

          <div class="product-card__price">
            $${product.price}
          </div>

          <div class="product-card__quantity">
            <select class="product-card__select js-quantity-select">
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>
        </div>

        <div class="added-message js-added-message">
          <i class="fa-solid fa-check"></i>
          Added
        </div>

        <button class="product-card__add-button js-add-to-cart" data-product-id="${product.id}">
          Add to Cart
        </button>
      </article>
      
  `;
    });
  }

  const productsGrid = document.querySelector(".js-products-grid");
  if (productsGrid) productsGrid.innerHTML = productsHTML;
}

function getStarsHTML(rating) {
  let starsHTML = "";
  const floorRating = Math.floor(rating);
  const hasHalfStar = rating - floorRating >= 0.5;

  for (let i = 1; i <= floorRating; i++) {
    starsHTML += '<i class="fa-solid fa-star"></i>';
  }

  if (hasHalfStar) {
    starsHTML += '<i class="fa-solid fa-star-half-stroke"></i>';
  }

  const totalStars = floorRating + (hasHalfStar ? 1 : 0);

  for (let i = totalStars; i < 5; i++) {
    starsHTML += '<i class="fa-regular fa-star"></i>';
  }

  return starsHTML;
}
