export type ProductType = 'geofabric' | 'hdpe';

export interface ProductSize {
  value: number;
  unit: string; // 'cm', 'inch', 'liter'
}

export interface GeofabricProduct {
  id: string;
  name: string;
  type: 'geofabric';
  description: string;
  gsm: number; // 400gsm for all geofabric
  sizes: ProductSize[]; // Different sizes available
  colors: string[]; // Different colors
  imageUrl: string; // Easy to replace with actual image path
  benefits: string[];
}

export interface HDPEProduct {
  id: string;
  name: string;
  type: 'hdpe';
  description: string;
  thicknesses: number[]; // Thickness in microns
  sizes: ProductSize[]; // Different sizes available
  imageUrl: string; // Easy to replace with actual image path
  benefits: string[];
}

export type Product = GeofabricProduct | HDPEProduct;

// Product catalog - configurable data
export const products: Product[] = [
  // Geofabric Products
  {
    id: 'geo-1',
    name: 'Standard Geofabric Grow Bag',
    type: 'geofabric',
    description:
      'Premium 400 GSM geofabric grow bags designed for optimal plant growth and root development.',
    gsm: 400,
    sizes: [
      { value: 12, unit: 'inch' },
      { value: 18, unit: 'inch' },
      { value: 24, unit: 'inch' },
    ],
    colors: ['Black', 'Brown', 'Grey'],
    imageUrl: 'https://via.placeholder.com/400x300?text=Geofabric+Grow+Bag',
    benefits: [
      'Excellent water drainage',
      'Promotes healthy root development',
      'Durable and long-lasting',
      'Environmentally friendly material',
    ],
  },
  {
    id: 'geo-2',
    name: 'Large Geofabric Grow Bag',
    type: 'geofabric',
    description:
      'Extra large 400 GSM geofabric grow bags for big plants and trees.',
    gsm: 400,
    sizes: [
      { value: 30, unit: 'inch' },
      { value: 36, unit: 'inch' },
      { value: 48, unit: 'inch' },
    ],
    colors: ['Black', 'Brown'],
    imageUrl:
      'https://via.placeholder.com/400x300?text=Large+Geofabric+Bag',
    benefits: [
      'Superior strength for large plants',
      'Enhanced air circulation',
      'Professional grade material',
      'Reusable for multiple seasons',
    ],
  },

  // HDPE Products
  {
    id: 'hdpe-1',
    name: 'Thin HDPE Grow Bag',
    type: 'hdpe',
    description:
      'Lightweight HDPE grow bags with 50 micron thickness for seedlings and small plants.',
    thicknesses: [50],
    sizes: [
      { value: 5, unit: 'liter' },
      { value: 10, unit: 'liter' },
      { value: 20, unit: 'liter' },
    ],
    imageUrl: 'https://via.placeholder.com/400x300?text=Thin+HDPE+Bag',
    benefits: [
      'Cost-effective solution',
      'Ideal for seedlings',
      'Lightweight and easy to handle',
      'Perfect for nurseries',
    ],
  },
  {
    id: 'hdpe-2',
    name: 'Standard HDPE Grow Bag',
    type: 'hdpe',
    description:
      'Durable HDPE grow bags with 75 micron thickness for general plant cultivation.',
    thicknesses: [75],
    sizes: [
      { value: 20, unit: 'liter' },
      { value: 35, unit: 'liter' },
      { value: 50, unit: 'liter' },
    ],
    imageUrl: 'https://via.placeholder.com/400x300?text=Standard+HDPE+Bag',
    benefits: [
      'Optimal strength-to-weight ratio',
      'Suitable for medium plants',
      'UV resistant',
      'Excellent durability',
    ],
  },
  {
    id: 'hdpe-3',
    name: 'Heavy-Duty HDPE Grow Bag',
    type: 'hdpe',
    description:
      'Premium HDPE grow bags with 100 micron thickness for large plants and long-term use.',
    thicknesses: [100],
    sizes: [
      { value: 50, unit: 'liter' },
      { value: 75, unit: 'liter' },
      { value: 100, unit: 'liter' },
    ],
    imageUrl:
      'https://via.placeholder.com/400x300?text=Heavy-Duty+HDPE+Bag',
    benefits: [
      'Maximum durability',
      'Perfect for commercial use',
      'Long lifespan',
      'Resistant to tears and punctures',
    ],
  },
];

// Helper functions
export function getProductsByType(
  type: ProductType,
): Product[] {
  return products.filter((p) => p.type === type);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getAllProductTypes(): ProductType[] {
  return ['geofabric', 'hdpe'];
}
