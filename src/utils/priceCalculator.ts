import axios from "axios";
import { Product, ProductWithPrice } from "../types/product";

let cachedGoldPrice: number | null = null;
let lastFetchTime: number = 0;
const CACHE_DURATION = 3600000; 

export async function fetchGoldPrice(): Promise<number> {
  const currentTime = Date.now();

  if (cachedGoldPrice && currentTime - lastFetchTime < CACHE_DURATION) {
    return cachedGoldPrice;
  }

  try {
    const apiKey = process.env.NEXT_PUBLIC_GOLDAPI_KEY;

    const response = await axios.get("https://www.goldapi.io/api/XAU/USD", {
      headers: {
        "x-access-token": apiKey,
        "Content-Type": "application/json",
      },
    });

    console.log("API Response:", JSON.stringify(response.data, null, 2));

    const pricePerOunce = response.data.price;
    const pricePerGram = pricePerOunce / 31.1035;

    cachedGoldPrice = pricePerGram;
    lastFetchTime = currentTime;

    return pricePerGram;
  } catch (error) {
    console.error("Error fetching gold price:", error);

    throw new Error(
      "Failed to fetch gold price from API. Please try again later."
    );
  }
}

export function calculateProductPrice(
  product: Product,
  goldPrice: number
): number {
  return (product.popularityScore + 1) * product.weight * goldPrice;
}

export function convertToRating(popularityScore: number): number {
  return Math.round(popularityScore * 5 * 10) / 10;
}

export async function enrichProductsWithPrice(
  products: Product[]
): Promise<ProductWithPrice[]> {
  const goldPrice = await fetchGoldPrice();

  return products.map((product) => ({
    ...product,
    price: calculateProductPrice(product, goldPrice),
    ratingScore: convertToRating(product.popularityScore),
  }));
}

export function filterProducts(
  products: ProductWithPrice[],
  minPrice?: number,
  maxPrice?: number,
  minPopularity?: number,
  maxPopularity?: number
): ProductWithPrice[] {
  return products.filter((product) => {
    if (minPrice !== undefined && product.price < minPrice) return false;
    if (maxPrice !== undefined && product.price > maxPrice) return false;

    if (minPopularity !== undefined && product.popularityScore < minPopularity)
      return false;
    if (maxPopularity !== undefined && product.popularityScore > maxPopularity)
      return false;

    return true;
  });
}
