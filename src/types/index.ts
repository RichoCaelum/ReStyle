export type ProductCategory =
  | 'Accessories'
  | 'Bags & Pouches'
  | 'Home & Living'
  | 'Custom Merchandise'
  | 'Limited Collection';

export type HomeCollectionFilter =
  | 'All'
  | 'Accessories'
  | 'Everyday Essentials'
  | 'Home & Living'
  | 'Custom Collection';

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  homeGroup: Exclude<HomeCollectionFilter, 'All'>;
  price: number;
  priceLabel: string;
  shortDescription: string;
  fullDescription: string;
  materialsUsed: string[];
  upcyclingStory: string;
  specs: {
    dimensions: string;
    weight: string;
    care: string;
    productionBatch: string;
  };
  availability: string;
  images: string[];
  badge: string;
  isFeatured?: boolean;
}

export type MaterialCategory =
  | 'Cotton Fabric'
  | 'Polyester Fabric'
  | 'Denim'
  | 'Linen'
  | 'Mixed Textile'
  | 'Fabric Scraps'
  | 'Production Leftovers';

export type MaterialStatus = 'Available' | 'Under Verification' | 'Reserved' | 'Sold';

export interface TextileMaterial {
  id: string;
  slug: string;
  name: string;
  fabricType: MaterialCategory;
  color: string;
  colorHex: string;
  condition: 'Deadstock Roll' | 'Clean Cuttings' | 'Sorted Scraps' | 'Grade A Leftover';
  estimatedWeightKg: number;
  weightLabel: string;
  location: string;
  priceOfferMethod: string;
  status: MaterialStatus;
  verificationNote: string;
  supplierDisplay: string;
  description: string;
  originStory: string;
  images: string[];
  minOrderNote: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
