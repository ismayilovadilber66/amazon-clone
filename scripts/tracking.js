import { initHeader } from "../components/header.js";
import { getOrder } from "../data/orders.js";
import { getProduct, getProducts } from "../data/api.js";
import { renderTrackingHTML, renderNotFoundHTML } from "./trackingUI.js";

async function init() {
  initHeader();
  await getProducts();

  const url = new URL(window.location.href);
  const orderId = url.searchParams.get("orderId");
  const productId = Number(url.searchParams.get("productId"));

  const order = getOrder(orderId);
  const orderProduct = order?.products.find((p) => p.productId === productId);
  const trackingContent = document.querySelector(".js-tracking-content");

  if (!order || !orderProduct) {
    trackingContent.innerHTML = renderNotFoundHTML();
    return;
  }

  const product = getProduct(productId);
  const { progress, status } = calculateProgress(order, orderProduct);

  trackingContent.innerHTML = renderTrackingHTML(
    order,
    orderProduct,
    product,
    progress,
    status,
  );
}

function calculateProgress(order, orderProduct) {
  const totalDeliveryTimeMs =
    orderProduct.estimatedDeliveryTimeMs - order.orderTimeMs;
  const timePassedMs = Date.now() - order.orderTimeMs;

  let progress = timePassedMs / totalDeliveryTimeMs;
  progress = Math.min(Math.max(progress, 0), 1);

  let status;
  if (progress < 1 / 3) {
    status = "Preparing";
  } else if (progress < 2 / 3) {
    status = "Shipped";
  } else {
    status = "Delivered";
  }

  return { progress, status };
}

init();
