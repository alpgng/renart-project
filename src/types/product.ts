export interface ProductImages {
  yellow: string;
  rose: string;
  white: string;
}

export interface Product {
  name: string;
  popularityScore: number;
  weight: number;
  images: ProductImages;
}

export interface ProductWithPrice extends Product {
  price: number;
  ratingScore: number; 
}

export type ColorOption = 'yellow' | 'rose' | 'white';

export interface PriceFilterOptions {
  minPrice?: number;
  maxPrice?: number;
}

export interface PopularityFilterOptions {
  minScore?: number;
  maxScore?: number;
}
