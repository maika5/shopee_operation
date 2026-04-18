export function getFormValues(form) {
  const formData = new FormData(form);

  return {
    productName: formData.get("productName").trim(),
    cost: Number(formData.get("cost")),
    weight: Number(formData.get("weight")),
    domesticShipping: Number(formData.get("domesticShipping")),
    profitRate: Number(formData.get("profitRate")),
  };
}
