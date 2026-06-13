import { cart } from "../../data/cart.js";
import { getProduct } from "../../data/api.js";
import { getDeliveryOption } from "../../data/deliveryOptions.js";
import { renderPaymentSummaryHTML } from "./paymentSummaryUI.js";
import { formatPrice } from "../utils/money.js";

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
}
