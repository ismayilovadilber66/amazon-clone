import { initHeader } from "../components/header.js";
import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { getProducts } from "../data/api.js";

initHeader();

const init = async () => {
  await getProducts();
  renderOrderSummary();
  renderPaymentSummary();
};

init();
