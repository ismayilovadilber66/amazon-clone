import { cart, clearCart } from "../../data/cart.js";
import { getProduct } from "../../data/api.js";
import { getDeliveryOption } from "../../data/deliveryOptions.js";
import { renderPaymentSummaryHTML } from "./paymentSummaryUI.js";
import { formatPrice } from "../utils/money.js";
import { addOrder } from "../../data/orders.js";

function generateOrderId() {
  return crypto.randomUUID();
}

function setupPlaceOrderButton(total) {
  const placeOrderBtn = document.querySelector(".js-place-order-btn");

  if (!placeOrderBtn) return;

  placeOrderBtn.addEventListener("click", () => {
    const order = {
      id: generateOrderId(),
      orderTimeMs: Date.now(),
      total,
      products: cart.map((carItem) => {
        const deliveryOption = getDeliveryOption(carItem.deliveryOptionId);

        return {
          productId: carItem.productId,
          quantity: carItem.quantity,
          estimatedDeliveryTimeMs:
            Date.now() + deliveryOption.days * 24 * 60 * 60 * 1000,
        };
      }),
    };

    addOrder(order);
    clearCart();
    window.location.href = "orders.html";
  });
}

export function renderPaymentSummary() {
  let productPrice = 0;
  let shippingPrice = 0;
  let totalQuantity = 0;

  cart.forEach((carItem) => {
    const product = getProduct(carItem.productId);

    productPrice += product.price * carItem.quantity;
    totalQuantity += carItem.quantity;

    const deliveryOption = getDeliveryOption(carItem.deliveryOptionId);
    shippingPrice += deliveryOption.price;
  });

  const totalBeforeTax = formatPrice(productPrice + shippingPrice);
  const tax = formatPrice(totalBeforeTax * 0.1);
  const total = formatPrice(totalBeforeTax + tax);

  document.querySelector(".js-payment-summary").innerHTML =
    renderPaymentSummaryHTML({
      totalQuantity,
      productPrice: formatPrice(productPrice),
      shippingPrice: formatPrice(shippingPrice),
      totalBeforeTax,
      tax,
      total,
    });
  setupPlaceOrderButton(total);
}
