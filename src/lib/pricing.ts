// Estimator harga sederhana — bisa diedit admin sesuai tarif aktual
export const BASE_PRICE: Record<string, number> = {
  "Kaos Sablon": 45000, "Kaos Komunitas": 42000, "Kaos Event": 40000,
  "Polo Shirt": 75000, "Jersey Custom": 85000, "Kemeja Custom": 135000,
  "Hoodie Custom": 135000, "Jaket Custom": 155000,
};
export const MATERIAL_MULT: Record<string, number> = {
  "Cotton Combed 30s": 1, "Cotton Combed 24s": 1.1, "Cotton Combed 20s": 1.2,
  "Lacoste Cotton Pique": 1, "Dryfit Premium": 1, "Oxford": 1, "Drill American": 1.15,
  "Fleece Cotton 320gsm": 1, "Fleece Cotton 380gsm": 1.15,
  "Taslan": 1, "Despo": 0.95,
};
export function quantityDiscount(qty: number) {
  if (qty >= 200) return 0.85;
  if (qty >= 100) return 0.9;
  if (qty >= 50) return 0.95;
  return 1;
}
export function calcEstimate(product: string, qty: number, material: string) {
  const base = BASE_PRICE[product] ?? 50000;
  const mat = MATERIAL_MULT[material] ?? 1;
  const disc = quantityDiscount(qty);
  const unit = Math.round(base * mat * disc);
  return { unit, total: unit * qty };
}
export const PRODUCT_OPTIONS = Object.keys(BASE_PRICE);
export const MATERIAL_OPTIONS = Object.keys(MATERIAL_MULT);
