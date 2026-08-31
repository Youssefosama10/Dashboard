const categoryImageMap: Record<string, string> = {
  Electronics: "/products/electronics.svg",
  Accessories: "/products/accessories.svg",
  Office: "/products/office.svg",
  Audio: "/products/audio.svg",
  Computing: "/products/computing.svg",
  "Smart Home": "/products/smart-home.svg",
  Gaming: "/products/gaming.svg",
  Storage: "/products/storage.svg",
  Peripherals: "/products/peripherals.svg",
  Mobile: "/products/mobile.svg",
};

export const DEFAULT_PRODUCT_IMAGE = "/products/electronics.svg";

export function getProductImage(category: string): string {
  return categoryImageMap[category] ?? DEFAULT_PRODUCT_IMAGE;
}
