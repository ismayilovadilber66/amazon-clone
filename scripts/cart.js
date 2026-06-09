export let cart = [];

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

export function addToCart(productId) {
  let matchingItem = cart.find((item) => item.productId === productId);

  if (matchingItem) {
    matchingItem.quantity += 1;
  } else {
    cart.push({
      productId: productId,
      quantity: 1,
    });
  }
  updateCartQuantityDOM();
}
