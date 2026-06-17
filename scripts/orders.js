import { initHeader } from "../components/header.js";
import { getOrders } from "../data/orders.js";
import { getProducts } from "../data/api.js";
import { addToCart, updateCartQuantityDOM } from "../data/cart.js";
import { renderOrdersHTML, renderEmptyOrdersHTML } from "./orderUI.js";

async function init() {
  initHeader();
  updateCartQuantityDOM();

  await getProducts();

  const orders = getOrders();
  const ordersGrid = document.querySelector(".js-orders-grid");

  if (orders.length === 0) {
    ordersGrid.innerHTML = renderEmptyOrdersHTML();
    return;
  }

  ordersGrid.innerHTML = renderOrdersHTML(orders);

  ordersGrid.addEventListener("click", (event) => {
    const buyAgainBtn = event.target.closest(".js-buy-again-button");

    if (!buyAgainBtn) return;

    const productId = Number(buyAgainBtn.dataset.productId);

    addToCart(productId, 1);

    if (buyAgainBtn.timeoutId) {
      clearTimeout(buyAgainBtn.timeoutId);
    }

    buyAgainBtn.innerHTML = `<i class="fa-solid fa-check"></i> Added`;
    buyAgainBtn.classList.add("order-item__buy-button--added");

    buyAgainBtn.timeoutId = setTimeout(() => {
      buyAgainBtn.innerHTML = "Buy it again";
      buyAgainBtn.classList.remove("order-item__buy-button--added");
    }, 1000);
  });
}

init();
