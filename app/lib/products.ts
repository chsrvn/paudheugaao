export type ProductType = 'geofabric' | 'hdpe';

export interface ProductSize {
  value: string;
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
    name: 'Geofabric Grow Bag',
    type: 'geofabric',
    description:
      'Premium 400 GSM geofabric grow bags designed for optimal plant growth and root development.',
    gsm: 400,
    sizes: [
      { value: '4x4', unit: 'inch' },
      { value: '6x6', unit: 'inch' },
      { value: '8x8', unit: 'inch' },
      { value: '10x10', unit: 'inch' },
      { value: '12x12', unit: 'inch' },
      { value: '15x15', unit: 'inch' },
      { value: '16x16', unit: 'inch' },
      { value: '18x18', unit: 'inch' },
      { value: '24x24', unit: 'inch' },
      { value: '12x', unit: 'inch' },
      { value: '15x6', unit: 'inch' },
      { value: '24x6', unit: 'inch' },
    ],
    colors: ['Maroon', 'Green', 'Camel', 'Light Gray', 'Dark Gray'],
    imageUrl: '/images/products/grow-bag.jpg',
    benefits: [
      'Excellent water drainage',
      'Promotes healthy root development',
      'Durable and long-lasting',
      'Environmentally friendly material',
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
      'HDPE grow bags with a thickness of 170-270 microns for cost-effective plant growing solutions.',
    thicknesses: [170,230,270],
    sizes: [
      { value: '4x4', unit: 'inch' },
      { value: '6x6', unit: 'inch' },
      { value: '8x8', unit: 'inch' },
      { value: '10x10', unit: 'inch' },
      { value: '12x12', unit: 'inch' },
      { value: '15x15', unit: 'inch' },
      { value: '16x16', unit: 'inch' },
      { value: '18x18', unit: 'inch' },
      { value: '24x24', unit: 'inch' },
      { value: '12x', unit: 'inch' },
      { value: '15x6', unit: 'inch' },
      { value: '24x6', unit: 'inch' },
    ],
    imageUrl: '/images/products/growbag.jpg',
    benefits: [
      'Cost-effective solution',
      'Ideal for seedlings',
      'Lightweight and easy to handle',
      'Perfect for nurseries',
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
