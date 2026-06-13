import { cart } from "../../data/cart.js";
import { getProduct } from "../../data/api.js";
import { getDeliveryOption } from "../../data/deliveryOptions.js";
import { renderPaymentSummaryHTML } from "./paymentSummaryUI.js";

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

  const totalBeforeTax = productPrice + shippingPrice;
  const tax = totalBeforeTax * 0.1;
  const total = totalBeforeTax + tax;

  document.querySelector(".js-payment-summary").innerHTML =
    renderPaymentSummaryHTML({
      totalQuantity,
      productPrice,
      shippingPrice,
      totalBeforeTax,
      tax,
      total,
    });
}
