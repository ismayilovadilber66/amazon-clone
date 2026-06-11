import { initHeader } from "./header.js";
import { getProducts } from "../data/api.js";
import { cart, updateCartQuantityDOM, addToCart } from "../data/cart.js";
import { renderProductsPage } from "../data/ui.js";

async function initApp() {
  initHeader();
  await renderProductsPage();
  setupCartListeners();
  updateCartQuantityDOM();
}

initApp();

function setupCartListeners() {
  const productsGrid = document.querySelector(".js-products-grid");

  if (productsGrid) {
    productsGrid.addEventListener("click", (event) => {
      const addToCartBtn = event.target.closest(".js-add-to-cart");
      if (!addToCartBtn) return;

      const productCard = addToCartBtn.closest(".js-product-card");
      if (!productCard) return;

      const productId = Number(addToCartBtn.dataset.productId);

      const quantitySelect = productCard.querySelector(".js-quantity-select");
      const selectedQuantity = Number(quantitySelect.value);

      addToCart(productId, selectedQuantity);

      const addedMessage = productCard.querySelector(".js-added-message");
      if (addToCartBtn.timeoutId) {
        clearTimeout(addToCartBtn.timeoutId);
      }

      addedMessage.classList.add("added-message--is-visible");
      addToCartBtn.timeoutId = setTimeout(() => {
        addedMessage.classList.remove("added-message--is-visible");
      }, 1000);
    });
  }
}

export function getStarsHTML(rating) {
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
