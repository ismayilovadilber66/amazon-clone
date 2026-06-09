export let cart = JSON.parse(localStorage.getItem("cart")) || [];

export function updateCartQuantityDOM() {
  let totalQuantity = 0;
  cart.forEach((item) => {
    totalQuantity += item.quantity;
  });

  const desktopCartQuantity = document.querySelector(
    ".nav__desktop__cart-count",
  );
  const mobileCartQuantity = document.querySelector(".mobile-menu__count");

  if (desktopCartQuantity) {
    desktopCartQuantity.textContent = totalQuantity;
  }

  if (mobileCartQuantity) {
    mobileCartQuantity.textContent = `(${totalQuantity})`;
  }
}

export function addToCart(productId, quantity) {
  let matchingItem = cart.find((item) => item.productId === productId);

  if (matchingItem) {
    matchingItem.quantity += quantity;
  } else {
    cart.push({ productId, quantity });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartQuantityDOM();
}
