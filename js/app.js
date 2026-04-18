import { calculatePrice } from "./calculator.js";
import { getFormValues } from "./form.js";
import { clearItem, loadItem, saveItem } from "./storage.js";
import { renderResult, renderSavedItem } from "./ui.js";

const form = document.getElementById("calculator-form");
const resultBox = document.getElementById("result");
const savedItemBox = document.getElementById("savedItem");
const saveButton = document.getElementById("saveButton");
const clearButton = document.getElementById("clearButton");

let latestCalculation = null;

function initializeSavedItem() {
  const savedItem = loadItem();
  renderSavedItem(savedItemBox, savedItem);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const values = getFormValues(form);
  latestCalculation = calculatePrice(values);
  renderResult(resultBox, latestCalculation);
});

saveButton.addEventListener("click", () => {
  if (!latestCalculation) {
    alert("先に価格を計算してください。");
    return;
  }

  saveItem(latestCalculation);
  renderSavedItem(savedItemBox, latestCalculation);
});

clearButton.addEventListener("click", () => {
  clearItem();
  renderSavedItem(savedItemBox, null);
});

initializeSavedItem();
