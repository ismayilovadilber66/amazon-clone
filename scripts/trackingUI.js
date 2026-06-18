export function renderTrackingHTML(
  order,
  orderProduct,
  product,
  progress,
  status,
) {
  const deliveryDate = dayjs(orderProduct.estimatedDeliveryTimeMs).format(
    "dddd, MMMM D",
  );

  return `
    <div class="tracking__title">
      <h1 class="tracking__title-text">
        Arriving on ${deliveryDate}
      </h1>
    </div>

    <div class="tracking__info">
      <p class="tracking__product-name">
        ${product.title}
      </p>

      <p class="tracking__product-quantity">
        Quantity: ${orderProduct.quantity}
      </p>
    </div>

    <img
      src="${product.thumbnail}"
      alt="${product.title}"
      class="tracking__product-image"
    />

    <div class="tracking__steps">
      <span class="tracking__step ${status === "Preparing" ? "tracking__step-active" : ""}">
        Preparing
      </span>
      <span class="tracking__step ${status === "Shipped" ? "tracking__step-active" : ""}">
        Shipped
      </span>
      <span class="tracking__step ${status === "Delivered" ? "tracking__step-active" : ""}">
        Delivered
      </span>
    </div>

    <div class="tracking__bar-bg">
      <div class="tracking__bar-fill" style="--progress: ${progress * 100}%"></div>
    </div>
  `;
}

export function renderNotFoundHTML() {
  return `
    <p class="tracking__not-found">
      This order was not found.
    </p>
  `;
}
