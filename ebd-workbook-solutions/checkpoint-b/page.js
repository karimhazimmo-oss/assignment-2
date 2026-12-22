// Checkpoint B — built to checkpoint-b/spec.md.
import { items } from "./items.js";

// Draws a list of items into #list, replacing whatever was there.
export function renderItems(list) {
  const listElement = document.querySelector("#list");
  listElement.textContent = "";

  for (const item of list) {
    const li = document.createElement("li");
    li.classList.add("listing");
    li.textContent = `${item.name} (${item.category})`;
    listElement.append(li);
  }
}

// Only the stationery.
export function matching() {
  return items.filter((item) => item.category === "stationery");
}

// Shows everything, then waits for the button. page.html calls this.
export function start() {
  renderItems(items);
  document.querySelector("#apply").addEventListener("click", () => {
    renderItems(matching());
  });
}
