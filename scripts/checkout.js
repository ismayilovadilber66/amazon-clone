import {
  cart,
  removeFromCart,
  updateCartQuantityDOM,
  updateQuantity,
  updateDeliveryOption,
} from "../data/cart.js";
import { getProducts } from "../data/api.js";
import { deliveryOptions } from "../data/deliveryOptions.js";

const handleCartActions = () => {
  const cartOrders = document.querySelector(".js-order-summary");
  if (!cartOrders) return;

  cartOrders.addEventListener("click", (event) => {
    // Update click
    const updateLink = event.target.closest(".js-update-link");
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

    // Save click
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
      return;
    }
    // Radio click
    const radioBtn = event.target.closest(".js-delivery-option");
    if (radioBtn) {
      const deliveryOptionId = radioBtn.dataset.deliveryOptionId;
      const productId = Number(radioBtn.dataset.productId);

      const option = deliveryOptions.find(
        (optionItem) => optionItem.id === deliveryOptionId,
      );

      const today = dayjs();
      const deliveryDate = today.add(option.days, "days");
      const dateString = deliveryDate.format("dddd, MMMM D");

      const deliveryCard = radioBtn.closest(".js-delivery-card");
      const dateElement = deliveryCard.querySelector(".js-delivery-card-date");
      dateElement.textContent = `Delivery date: ${dateString}`;

      updateDeliveryOption(productId, deliveryOptionId);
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

    const deliveryOptionId = cartItem.deliveryOptionId;

    let deliveryOption;

    deliveryOptions.forEach((option) => {
      if (option.id === deliveryOptionId) {
        deliveryOption = option;
      }
    });

    const today = dayjs();
    const deliveryDate = today.add(deliveryOption.days, "days");
    const dateString = deliveryDate.format("dddd, MMMM D");

    cartSummaryHTML += `                                              
    <div class="delivery-card js-delivery-card">
        <h3 class="delivery-card__date js-delivery-card-date ">
          Delivery date: ${dateString}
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
            ${deliveryOptionsHTML(matchingProduct, cartItem)}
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

function deliveryOptionsHTML(matchingProduct, cartItem) {
  let html = "";

  deliveryOptions.forEach((deliveryOption) => {
    const today = dayjs();
    const deliveryDate = today.add(deliveryOption.days, "days");

    const dateString = deliveryDate.format("dddd, MMMM D");
    const priceString =
      deliveryOption.price === 0 ? "FREE" : `$${deliveryOption.price} -`;

    const isChecked = deliveryOption.id === cartItem.deliveryOptionId;

    html += `
      <label class="delivery-option">
        <input type="radio" class="delivery-option__input js-delivery-option" data-delivery-option-id="${deliveryOption.id}" data-product-id="${matchingProduct.id}" name="delivery-${matchingProduct.id}" ${isChecked ? "checked" : ""}>
        <div class="delivery-option__content">
          <span class="delivery-option__date">
            ${dateString}
          </span>
          <span class="delivery-option__label">
            ${priceString} Shipping
          </span>
        </div>
      </label>
    `;
  });
  return html;
}
