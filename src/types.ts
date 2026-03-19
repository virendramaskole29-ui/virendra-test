export interface Product {
  id: string;
  name: string;
  benefit: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  description: string;
  benefits: string[];
  isBestSeller?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  image?: string;
}
