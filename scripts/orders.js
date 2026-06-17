import { initHeader } from "../components/header.js";
import { getOrders } from "../data/orders.js";
import { getProducts } from "../data/api.js";
import { updateCartQuantityDOM } from "../data/cart.js";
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
}

init();
