const STORAGE_KEY = "saved-product-v1";

export function saveItem(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function loadItem() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw);
  } catch (error) {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

export function clearItem() {
  localStorage.removeItem(STORAGE_KEY);
}
