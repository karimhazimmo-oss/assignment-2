// Checkpoint A — built to checkpoint-a/spec.md.
// Check with:  npm test a

import { findAllOrders, findOrderById } from "./orders-db.js";

// Every order in the database.
export async function loadOrders() {
  const orders = await findAllOrders();
  return orders;
}

// Only the cancelled orders from Giza.
export function myOrders(orders) {
  return orders.filter(
    (order) => order.city === "Giza" && order.status === "cancelled"
  );
}

// Total revenue: price is for ONE item, so multiply by the quantity.
export function summarize(orders) {
  return orders.reduce((total, order) => total + order.price * order.quantity, 0);
}

// A label for one order. A missing id rejects, so catch it here.
export async function describeOrder(id) {
  try {
    const { student, quantity, item } = await findOrderById(id);
    return `${student} ordered ${quantity} x ${item}`;
  } catch {
    return `Missing order: ${id}`;
  }
}

// JSON text holding only the student and item of each order.
export function toJsonLines(orders) {
  return JSON.stringify(orders.map(({ student, item }) => ({ student, item })));
}
