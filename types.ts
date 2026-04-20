export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface Category extends CosmicObject {
  type: 'categories';
  metadata: {
    name?: string;
    description?: string;
    image?: {
      url: string;
      imgix_url: string;
    };
  };
}

export type InventoryStatus = 'In Stock' | 'Out of Stock' | 'Pre-Order' | 'Discontinued';

export interface Product extends CosmicObject {
  type: 'products';
  metadata: {
    name?: string;
    description?: string;
    price?: number;
    compare_at_price?: number;
    sku?: string;
    featured_image?: {
      url: string;
      imgix_url: string;
    };
    gallery?: Array<{
      url: string;
      imgix_url: string;
    }>;
    inventory_status?: InventoryStatus | { key: string; value: string };
    stock_quantity?: number;
    category?: Category;
    featured?: boolean;
  };
}

export interface Variant extends CosmicObject {
  type: 'variants';
  metadata: {
    variant_name?: string;
    product?: Product;
    sku?: string;
    size?: string;
    color?: string;
    price_adjustment?: number;
    stock?: number;
    variant_image?: {
      url: string;
      imgix_url: string;
    };
  };
}

export interface Review extends CosmicObject {
  type: 'reviews';
  metadata: {
    review_title?: string;
    rating?: number | { key: string; value: string };
    comment?: string;
    customer_name?: string;
    customer_email?: string;
    product?: Product;
    verified_purchase?: boolean;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}