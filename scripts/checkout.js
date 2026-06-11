import {
  cart,
  removeFromCart,
  updateCartQuantityDOM,
  updateQuantity,
} from "../data/cart.js";
import { getProducts } from "../data/api.js";

const handleCartActions = () => {
  const cartOrders = document.querySelector(".js-order-summary");
  if (!cartOrders) return;

  cartOrders.addEventListener("click", (event) => {
    // Update klik
    console.log("click işlədi", event.target);
    const updateLink = event.target.closest(".js-update-link");
    console.log("updateLink:", updateLink);
    if (updateLink) {
      const deliveryCard = updateLink.closest(".js-delivery-card");
      const productId = Number(updateLink.dataset.productId);
      const quantityValue = deliveryCard.querySelector(".js-quantity-value");

      quantityValue.classList.add("hidden");
      updateLink.textContent = "Save";
      updateLink.classList.remove("js-update-link");
      updateLink.classList.add("js-save-link");
      updateLink.dataset.productId = productId;

      const inputElement = document.createElement("input");
      inputElement.type = "number";
      inputElement.classList.add("js-quantity-input", "quantity-input");
      const cartItem = cart.find((item) => item.productId === productId);
      inputElement.value = cartItem.quantity;
      quantityValue.insertAdjacentElement("afterend", inputElement);
      return;
    }

    // Save klik
    const saveLink = event.target.closest(".js-save-link");
    if (saveLink) {
      const deliveryCard = saveLink.closest(".js-delivery-card");
      const productId = Number(saveLink.dataset.productId);
      const inputElement = deliveryCard.querySelector(".js-quantity-input");
      const newQuantity = Number(inputElement.value);

      updateQuantity(productId, newQuantity);

      const quantityValue = deliveryCard.querySelector(".js-quantity-value");
      quantityValue.textContent = newQuantity;
      quantityValue.classList.remove("hidden");

      saveLink.textContent = "Update";
      saveLink.classList.remove("js-save-link");
      saveLink.classList.add("js-update-link");

      inputElement.remove();
      updateCartQuantityDOM();
    }
  });
};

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
      updateCartQuantityDOM();
    });
  }
};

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
                <span class="product-info__quantity js-product-quantity">
                  Quantity: <span class="js-quantity-value">${cartItem.quantity}</span> 
                </span>
                <button class="action-link product-info__button js-update-link" data-product-id="${matchingProduct.id}">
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

  updateCartQuantityDOM();
  handleCartActions();
  deleteCartProducts();
};
cartOrderProducts();
