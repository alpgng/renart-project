import { NextRequest, NextResponse } from 'next/server';
import productsData from '../../../data/products.json';
import { enrichProductsWithPrice, filterProducts } from '../../../utils/priceCalculator';
import { Product } from '../../../types/product';

export async function GET(request: NextRequest) {
  try {
    // Parse query parameters for filtering
    const { searchParams } = new URL(request.url);
    const minPrice = searchParams.get('minPrice') ? parseFloat(searchParams.get('minPrice')!) : undefined;
    const maxPrice = searchParams.get('maxPrice') ? parseFloat(searchParams.get('maxPrice')!) : undefined;
    const minPopularity = searchParams.get('minPopularity') ? parseFloat(searchParams.get('minPopularity')!) : undefined;
    const maxPopularity = searchParams.get('maxPopularity') ? parseFloat(searchParams.get('maxPopularity')!) : undefined;

    // Add price and rating information to products
    const productsWithPrice = await enrichProductsWithPrice(productsData as Product[]);
    
    // Apply filters if any are provided
    let filteredProducts = productsWithPrice;
    if (minPrice !== undefined || maxPrice !== undefined || minPopularity !== undefined || maxPopularity !== undefined) {
      filteredProducts = filterProducts(
        productsWithPrice,
        minPrice,
        maxPrice,
        minPopularity,
        maxPopularity
      );
    }

    // Format prices to 2 decimal places for display
    const formattedProducts = filteredProducts.map(product => ({
      ...product,
      price: Math.round(product.price * 100) / 100
    }));

    return NextResponse.json(formattedProducts);
  } catch (error) {
    console.error('Error processing products:', error);
    return NextResponse.json(
      { error: 'Failed to process products' },
      { status: 500 }
    );
  }
}
