export let orders = JSON.parse(localStorage.getItem("orders")) || [];

function saveToStorage() {
  localStorage.setItem("orders", JSON.stringify(orders));
}

export function addOrder(order) {
  orders.unshift(order);
  saveToStorage();
}

export function getOrders() {
  return orders;
}

export function getOrder(orderId) {
  return orders.find((order) => order.id === orderId);
}
