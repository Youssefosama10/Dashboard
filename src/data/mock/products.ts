import type { Product } from "@/types";
import { getProductImage } from "@/lib/product-images";

const productNames = [
  "Wireless Pro Headphones", "Smart Watch Series X", "Ultra HD Monitor 27\"",
  "Mechanical Keyboard RGB", "Ergonomic Office Chair", "USB-C Hub Pro",
  "Portable SSD 1TB", "Webcam 4K Pro", "Bluetooth Speaker Mini",
  "Laptop Stand Aluminum", "Wireless Mouse Elite", "Tablet Pro 12\"",
  "Noise Cancelling Earbuds", "Smart Home Hub", "Fitness Tracker Band",
  "External GPU Enclosure", "Document Scanner Pro", "Ring Light Studio",
  "Gaming Controller Pro", "Power Bank 20000mAh", "Desk Lamp LED",
  "Microphone Condenser", "Cable Management Kit", "Monitor Arm Dual",
  "Keyboard Wrist Rest", "Webcam Privacy Cover", "HDMI Switch 4K",
  "Ethernet Adapter USB", "Phone Stand Adjustable", "Laptop Sleeve Premium",
  "Screen Protector Pack", "Cleaning Kit Electronics", "Storage Box Cable",
  "Headphone Stand Wood", "Mouse Pad XL", "USB Flash Drive 128GB",
  "Portable Projector Mini", "Smart Plug 4-Pack", "Security Camera Indoor",
  "Doorbell Camera HD", "Thermostat Smart", "Air Purifier Compact",
  "Humidifier Ultrasonic", "Coffee Maker Smart", "Blender High-Speed",
];

const categories = [
  "Electronics", "Accessories", "Office", "Audio", "Computing",
  "Smart Home", "Gaming", "Storage", "Peripherals", "Mobile",
];

const statuses: Product["status"][] = ["active", "draft", "archived"];

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export const products: Product[] = productNames.map((name, i) => {
  const category = categories[i % categories.length];
  return {
    id: `prod-${String(i + 1).padStart(3, "0")}`,
    name,
    category,
    price: Math.floor(seededRandom(i * 11) * 450) + 29,
    stock: Math.floor(seededRandom(i * 17) * 200),
    rating: Math.round((seededRandom(i * 23) * 2 + 3) * 10) / 10,
    sales: Math.floor(seededRandom(i * 31) * 500) + 10,
    status: statuses[i % 10 === 0 ? 1 : 0],
    image: getProductImage(category),
    description: `Premium ${name.toLowerCase()} designed for professionals and enthusiasts.`,
  };
});

export function getBestSellingProducts(limit = 5): Product[] {
  return [...products].sort((a, b) => b.sales - a.sales).slice(0, limit);
}

export function getLowStockProducts(threshold = 10): Product[] {
  return products.filter((p) => p.stock < threshold && p.status === "active");
}
