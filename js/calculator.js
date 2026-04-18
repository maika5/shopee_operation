export function calculatePrice({ productName, cost, weight, domesticShipping, profitRate }) {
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
