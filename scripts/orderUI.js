import { getProduct } from "../data/api.js";

export function renderOrdersHTML(orders) {
  let html = "";

  orders.forEach((order) => {
    html += renderOrderHTML(order);
  });

  return html;
}
function renderOrderHTML(order) {
  const orderDate = dayjs(order.orderTimeMs).format("MMMM D");

  let itemsHTML = "";
  order.products.forEach((orderProduct) => {
    itemsHTML += renderOrderItemHTML(order, orderProduct);
  });

  return `
  <article class="order-card">
    <div class="order-card__container">

      <div class="order-card__header order-header">
        <div class="order-header__left">
          <div class="order-header__meta">
            <span class="order-header__meta-label">
              Order Placed:
            </span>
            <span class="order-header__meta-value">
              ${orderDate}
            </span>
          </div>

          <div class="order-header__meta">
            <span class="order-header__meta-label">
              Total:
            </span>
            <span class="order-header__meta-value">
              $${order.total.toFixed(2)}
            </span>
          </div>
        </div>

        <div class="order-header__right">
          <div class="order-header__meta">
            <span class="order-header__meta-label">
              Order ID:
            </span>
            <span class="order-header__meta-value">
              ${order.id}
            </span>
          </div>
        </div>
      </div>

      <div class="order-card__body">
        ${itemsHTML}
      </div>
    </div>
  </article>
`;
}

function renderOrderItemHTML(order, orderProduct) {
  const product = getProduct(orderProduct.productId);

  if (!product) return "";

  const arrivalDate = dayjs(orderProduct.estimatedDeliveryTimeMs).format(
    "MMMM D",
  );

  return `
    <div class="order-item">
      <div class="order-item__left">

        <div class="order-item__image-container">
          <img src="${product.thumbnail}" alt="${product.title}" class="order-item__image">
        </div>

        <div class="order-item__details">
          <p class="order-item__name">
            ${product.title}
          </p>

          <p class="order-item__delivery">
            Arriving on: 
            <span class="order-item__delivery-date">
              ${arrivalDate}
            </span> 
          </p>

          <p class="order-item__quantity">
            Quantity: 
            <span class="order-item__quantity-number">
              ${orderProduct.quantity}
            </span>
          </p>

          <button class="order-item__buy-button js-buy-again-button" data-product-id="${orderProduct.productId}">
            Buy it again
          </button>
        </div>
      </div>

      <div class="order-item__right">
        <a href="tracking.html?orderId=${order.id}&productId=${orderProduct.productId}" class="order-item__track-link">
          Track package
        </a>
      </div>
    </div>
  `;
}

export function renderEmptyOrdersHTML() {
  return `
    <p class="orders__empty-text">
      You don't have any orders yet.
    </p>
    <a href="amazon.html" class="orders__empty-link">
      Start shopping
    </a>
  `;
}
