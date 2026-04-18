const STORAGE_KEY = "saved-product-v1";

const form = document.getElementById("calculator-form");
const resultBox = document.getElementById("result");
const savedItemBox = document.getElementById("savedItem");
const saveButton = document.getElementById("saveButton");
const clearButton = document.getElementById("clearButton");

let latestCalculation = null;

function formatYen(value) {
  return new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "JPY",
    maximumFractionDigits: 0,
  }).format(value);
}

function calculatePrice({ productName, cost, weight, domesticShipping, profitRate }) {
  // まずは分かりやすい仮の計算式にしています。
  const weightHandlingCost = weight * 0.4;
  const totalCost = cost + domesticShipping + weightHandlingCost;
  const recommendedPrice = Math.ceil(totalCost * (1 + profitRate / 100));
  const estimatedProfit = recommendedPrice - totalCost;

  return {
    productName,
    cost,
    weight,
    domesticShipping,
    profitRate,
    weightHandlingCost,
    totalCost,
    recommendedPrice,
    estimatedProfit,
    savedAt: new Date().toLocaleString("ja-JP"),
  };
}

function renderResult(data) {
  resultBox.classList.remove("empty");
  resultBox.innerHTML = `
    <div><strong>商品名:</strong> ${data.productName}</div>
    <div><strong>総コスト:</strong> ${formatYen(data.totalCost)}</div>
    <div><strong>重さによる追加コスト:</strong> ${formatYen(data.weightHandlingCost)}</div>
    <div class="strong-price">推奨販売価格: ${formatYen(data.recommendedPrice)}</div>
    <div><strong>見込み利益:</strong> ${formatYen(data.estimatedProfit)}</div>
  `;
}

function renderSavedItem(data) {
  if (!data) {
    savedItemBox.className = "saved-item empty";
    savedItemBox.textContent = "まだ保存された商品はありません。";
    return;
  }

  savedItemBox.className = "saved-item";
  savedItemBox.innerHTML = `
    <div><strong>商品名:</strong> ${data.productName}</div>
    <div><strong>保存した推奨販売価格:</strong> ${formatYen(data.recommendedPrice)}</div>
    <div><strong>保存時刻:</strong> ${data.savedAt}</div>
  `;
}

function getFormValues() {
  const formData = new FormData(form);

  return {
    productName: formData.get("productName").trim(),
    cost: Number(formData.get("cost")),
    weight: Number(formData.get("weight")),
    domesticShipping: Number(formData.get("domesticShipping")),
    profitRate: Number(formData.get("profitRate")),
  };
}

function loadSavedItem() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    renderSavedItem(null);
    return;
  }

  try {
    const savedData = JSON.parse(raw);
    renderSavedItem(savedData);
  } catch (error) {
    localStorage.removeItem(STORAGE_KEY);
    renderSavedItem(null);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const values = getFormValues();
  latestCalculation = calculatePrice(values);
  renderResult(latestCalculation);
});

saveButton.addEventListener("click", () => {
  if (!latestCalculation) {
    alert("先に価格を計算してください。");
    return;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(latestCalculation));
  renderSavedItem(latestCalculation);
});

clearButton.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  renderSavedItem(null);
});

loadSavedItem();
