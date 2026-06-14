import {
  cart,
  removeFromCart,
  updateCartQuantityDOM,
  updateQuantity,
  updateDeliveryOption,
} from "../../data/cart.js";
import { getProducts, getProduct } from "../../data/api.js";
import {
  deliveryOptions,
  getDeliveryOption,
} from "../../data/deliveryOptions.js";
import { renderOrderSummaryHTML } from "./orderSummaryUI.js";
import { renderPaymentSummary } from "./paymentSummary.js";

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
      renderPaymentSummary();
      return;
    }
    // Delete click
    const deleteLink = event.target.closest(".js-delete-link");
    if (deleteLink) {
      const deliveryCard = deleteLink.closest(".js-delivery-card");
      if (!deliveryCard) return;

      const productId = Number(deleteLink.dataset.productId);
      removeFromCart(productId);
      deliveryCard.remove();
      updateCartQuantityDOM();
      renderPaymentSummary();

      if (cart.length === 0) {
        document
          .querySelector(".checkout-card__left")
          .classList.add("checkout-card__left--empty");
        document.querySelector(".js-order-summary").innerHTML = `
          <p class="empty-cart__text">Your cart is empty.</p>
          <a href="amazon.html" class="empty-cart__btn">View products</a>
        `;
      }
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
      renderPaymentSummary();
    }
  });
};

export const renderOrderSummary = () => {
  let cartSummaryHTML = "";

  cart.forEach((cartItem) => {
    const productId = cartItem.productId;

    const matchingProduct = getProduct(productId);

    const deliveryOptionId = cartItem.deliveryOptionId;

    const deliveryOption = getDeliveryOption(deliveryOptionId);

    const today = dayjs();
    const deliveryDate = today.add(deliveryOption.days, "days");
    const dateString = deliveryDate.format("dddd, MMMM D");

    cartSummaryHTML += renderOrderSummaryHTML(
      matchingProduct,
      cartItem,
      dateString,
    );
  });

  if (cart.length === 0) {
    document
      .querySelector(".checkout-card__left")
      .classList.add("checkout-card__left--empty");

    cartSummaryHTML = `
      <p class="empty-cart__text">Your cart is empty.</p>
      <a href="amazon.html" class="empty-cart__btn">View products</a>
    `;
  }

  document.querySelector(".js-order-summary").innerHTML = cartSummaryHTML;

  updateCartQuantityDOM();
  handleCartActions();
};
