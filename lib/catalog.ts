export const PRODUCTS = [
  { id:"volt-mini", name:"Power Volta Nano 10K", capacity:"10,000 mAh", price:2000, image:"/products/nano.png", description:"Pocket-sized everyday power with fast USB charging." },
  { id:"volt-wireless", name:"Power Volta Magnetic 10K", capacity:"10,000 mAh", price:3000, image:"/products/xage.png", description:"Magnetic wireless convenience for your everyday carry." },
  { id:"volt-fast", name:"Power Volta Boost 20K", capacity:"20,000 mAh", price:5000, image:"/products/ultima.png", description:"High-capacity, high-speed backup for long days." },
] as const;
export type ProductId = typeof PRODUCTS[number]["id"];
export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id) ?? PRODUCTS[0];
export const money = (amount: number) => `Rs. ${new Intl.NumberFormat("en-NP").format(amount)}`;
export function offerFor(quantity: number, price: number) { if (quantity >= 3) return { discount: Math.round(price * .5), label:"50% off your 3rd power bank" }; return { discount:0, label: quantity >= 2 ? "Free fast mobile charger included" : "Buy 2, get a fast charger free" }; }
