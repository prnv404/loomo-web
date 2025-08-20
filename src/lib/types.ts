export type Product = {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  offerEndDate?: string;
  images: {
    src: string;
    alt: string;
    'data-ai-hint'?: string;
  }[];
  sizes: string[];
  colors: string[];
  description: string;
  sku: string;
};
