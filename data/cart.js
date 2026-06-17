import { deliveryOptions } from "./deliveryOptions.js";

export let cart = JSON.parse(localStorage.getItem("cart")) || [];

export function setCartItemQuantity(productId, quantity) {
  let matchingItem = cart.find((item) => item.productId === productId);

  if (matchingItem) {
    matchingItem.quantity = quantity;
  } else {
    cart.push({ productId, quantity, deliveryOptionId: deliveryOptions[0].id });
  }

  saveToStorage();
  updateCartQuantityDOM();
}

export function updateDeliveryOption(productId, deliveryOptionId) {
  const cartItem = cart.find((item) => item.productId === productId);
  cartItem.deliveryOptionId = deliveryOptionId;
  saveToStorage();
}

export function updateQuantity(productId, newQuantity) {
  const cartItem = cart.find((item) => item.productId === productId);
  cartItem.quantity = newQuantity;
  saveToStorage();
}

function saveToStorage() {
  localStorage.setItem("cart", JSON.stringify(cart));
}
export function removeFromCart(productId) {
  const newCart = [];
  cart.forEach((cartItem) => {
    if (cartItem.productId !== productId) {
      newCart.push(cartItem);
    }
  });
  cart = newCart;
  saveToStorage();
}

export function updateCartQuantityDOM() {
  let totalQuantity = 0;
  cart.forEach((item) => {
    totalQuantity += item.quantity;
  });

  const desktopCartQuantity = document.querySelector(
    ".nav__desktop__cart-count",
  );
  const mobileCartQuantity = document.querySelector(".mobile-menu__count");

  const checkoutQuantity = document.querySelector(".js-checkout-quantity");
  const orderSummaryItems = document.querySelector(".js-order-summary-items");

  if (desktopCartQuantity) {
    desktopCartQuantity.textContent = totalQuantity;
  }

  if (mobileCartQuantity) {
    mobileCartQuantity.textContent = `(${totalQuantity})`;
  }
  if (checkoutQuantity) {
    checkoutQuantity.textContent = `${totalQuantity} items`;
  }

  if (orderSummaryItems) {
    orderSummaryItems.textContent = `Item(${totalQuantity}):`;
  }
}

export function addToCart(productId, quantity) {
  let matchingItem = cart.find((item) => item.productId === productId);

  if (matchingItem) {
    matchingItem.quantity += quantity;
  } else {
    cart.push({ productId, quantity, deliveryOptionId: deliveryOptions[0].id });
  }
  saveToStorage();
  updateCartQuantityDOM();
}

export function clearCart() {
  cart.length = 0;
  saveToStorage();
  updateCartQuantityDOM();
}
