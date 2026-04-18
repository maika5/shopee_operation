export function formatYen(value) {
  return new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "JPY",
    maximumFractionDigits: 0,
  }).format(value);
}

export function renderResult(resultBox, data) {
  resultBox.classList.remove("empty");
  resultBox.innerHTML = `
    <div><strong>商品名:</strong> ${data.productName}</div>
    <div><strong>総コスト:</strong> ${formatYen(data.totalCost)}</div>
    <div><strong>重さによる追加コスト:</strong> ${formatYen(data.weightHandlingCost)}</div>
    <div class="strong-price">推奨販売価格: ${formatYen(data.recommendedPrice)}</div>
    <div><strong>見込み利益:</strong> ${formatYen(data.estimatedProfit)}</div>
  `;
}

export function renderSavedItem(savedItemBox, data) {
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
