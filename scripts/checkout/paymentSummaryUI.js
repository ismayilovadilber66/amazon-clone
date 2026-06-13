export function renderPaymentSummaryHTML({
  totalQuantity,
  productPrice,
  shippingPrice,
  totalBeforeTax,
  tax,
  total,
}) {
  const paymentSummaryHTML = `
    <div class="order-summary">
      <h3 class="order-summary__title">
        Order Summary
      </h3>
      <div class="order-summary__row">
        <span class="order-summary__label js-order-summary-items">
          Items (${totalQuantity}):
        </span>
        <span class="order-summary__value">
          $${productPrice}
        </span>
      </div>

      <div class="order-summary__row">
        <span class="order-summary__label">
          Shipping & handling:
        </span>
        <span class="order-summary__value">
          $${shippingPrice}
        </span>
      </div>
      <div class="order-summary__row">
        <span class="order-summary__label">
          Total before tax:
        </span>
        <span class="order-summary__value">
          $${totalBeforeTax}
        </span>
      </div>
      <div class="order-summary__row">
        <span class="order-summary__label">
          Estimated tax (10%):
        </span>
        <span class="order-summary__value">
          $${tax}
        </span>
      </div>
      <hr class="order-summary__divider">
      <div class="order-summary__row order-summary__row--total">
        <span class="order-summary__total-label">
          Order total:
        </span>
        <span class="order-summary__total-value">
          $${total}
        </span>
      </div>
      <a href="orders.html" class="order-summary__place-order-btn">
        Place your order
      </a>
    </div>
  `;
  return paymentSummaryHTML;
}
