import { cart, removeFromCart } from "../data/cart.js";
import { getProducts } from "../data/api.js";

const deleteCartProducts = () => {
  const cartOrders = document.querySelector(".js-order-summary");
  if (cartOrders) {
    cartOrders.addEventListener("click", (event) => {
      const deleteLink = event.target.closest(".js-delete-link");
      if (!deleteLink) return;

      const deliveryCard = deleteLink.closest(".js-delivery-card");
      if (!deliveryCard) return;

      const productId = Number(deleteLink.dataset.productId);

      removeFromCart(productId);
      deliveryCard.remove();
    });
  }
};
deleteCartProducts();

const cartOrderProducts = async () => {
  let cartSummaryHTML = "";

  const products = await getProducts();

  cart.forEach((cartItem) => {
    const productId = cartItem.productId;

    const matchingProduct = products.find(
      (product) => product.id === productId,
    );

    cartSummaryHTML += `                                                
    <div class="delivery-card js-delivery-card">
        <h3 class="delivery-card__date">
          Delivery date: Friday, April 10
        </h3>
        
        <div class="delivery-card__content">
          
          <div class="product-info">
            <div class="product-info__image-container">
              <img src="${matchingProduct.thumbnail}" alt="${matchingProduct.title}" class="product-info__image">
            </div>

            <div class="product-info__details">
              <p class="product-info__name">
                ${matchingProduct.title}
              </p>
              <p class="product-info__price">
                $${matchingProduct.price}
              </p>
              <div class="product-info__actions">
                <span class="product-info__quantity">
                  Quantity: ${cartItem.quantity}
                </span>
                <button class="action-link product-info__button">
                  Update
                </button>
                <button class="action-link product-info__button js-delete-link" data-product-id="${matchingProduct.id}">
                  Delete
                </button>
              </div>
            </div>
          </div>

          <div class="delivery-options">
            <h3 class="delivery-options__title">
              Choose a delivery option:
            </h3>

            <label class="delivery-option">
              <input type="radio" class="delivery-option__input" name="delivery-${matchingProduct.id}" checked>
              <div class="delivery-option__content">
                <span class="delivery-option__date">
                  Friday, April 10
                </span>
                <span class="delivery-option__label">
                  FREE Shipping
                </span>
              </div>
            </label>

            <label class="delivery-option">
              <input type="radio" class="delivery-option__input" name="delivery-${matchingProduct.id}">
              <div class="delivery-option__content">
                <span class="delivery-option__date">
                  Monday, April 6
                </span>
                <span class="delivery-option__label">
                  $4.99 - Shipping
                </span>
              </div>
            </label>

            <label class="delivery-option">
              <input type="radio" class="delivery-option__input" name="delivery-${matchingProduct.id}">
              <div class="delivery-option__content">
                <span class="delivery-option__date">
                  Thursday, April 2
                </span>
                <span class="delivery-option__label">
                  $9.99 - Shipping
                </span>
              </div>
            </label>
          </div>

        </div>
    </div>`;
  });

  document.querySelector(".js-order-summary").innerHTML = cartSummaryHTML;
};
cartOrderProducts();
