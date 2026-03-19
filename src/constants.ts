import { Product, Testimonial } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Ashwagandha Vitality Capsules',
    benefit: 'Stress relief & energy booster',
    price: 24.99,
    originalPrice: 34.99,
    rating: 4.8,
    reviews: 124,
    image: 'https://picsum.photos/seed/ashwagandha/600/600',
    category: 'Supplements',
    isBestSeller: true,
    description: 'Pure Ashwagandha root extract to help your body manage stress and maintain energy levels throughout the day.',
    benefits: [
      'Reduces stress and anxiety',
      'Improves sleep quality',
      'Boosts cognitive function',
      'Supports immune system'
    ]
  },
  {
    id: '2',
    name: 'Turmeric Curcumin Gold',
    benefit: 'Joint health & anti-inflammatory',
    price: 19.99,
    originalPrice: 29.99,
    rating: 4.9,
    reviews: 89,
    image: 'https://picsum.photos/seed/turmeric/600/600',
    category: 'Supplements',
    isBestSeller: true,
    description: 'High-potency Turmeric with Bioperine for maximum absorption and powerful anti-inflammatory support.',
    benefits: [
      'Supports joint health',
      'Powerful antioxidant',
      'Improves digestion',
      'Promotes healthy skin'
    ]
  },
  {
    id: '3',
    name: 'Brahmi Focus Elixir',
    benefit: 'Memory & mental clarity',
    price: 22.50,
    rating: 4.7,
    reviews: 56,
    image: 'https://picsum.photos/seed/brahmi/600/600',
    category: 'Brain Health',
    description: 'Traditional Ayurvedic herb known for enhancing memory, focus, and overall cognitive performance.',
    benefits: [
      'Enhances memory retention',
      'Reduces mental fatigue',
      'Promotes calm focus',
      'Supports nervous system'
    ]
  },
  {
    id: '4',
    name: 'Triphala Digestive Care',
    benefit: 'Detox & digestive balance',
    price: 18.00,
    originalPrice: 22.00,
    rating: 4.6,
    reviews: 210,
    image: 'https://picsum.photos/seed/triphala/600/600',
    category: 'Digestion',
    description: 'A classic Ayurvedic blend of three fruits for gentle detoxification and optimal digestive health.',
    benefits: [
      'Gentle internal cleansing',
      'Supports regular bowel movements',
      'Rich in Vitamin C',
      'Improves nutrient absorption'
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    rating: 5,
    text: 'The Ashwagandha capsules have completely transformed my daily routine. I feel much more balanced and energetic.',
    image: 'https://picsum.photos/seed/priya/100/100'
  },
  {
    id: '2',
    name: 'Arjun Mehta',
    rating: 5,
    text: 'High-quality products that actually work. The Turmeric Gold helped significantly with my knee pain after just two weeks.',
    image: 'https://picsum.photos/seed/arjun/100/100'
  },
  {
    id: '3',
    name: 'Sarah Jenkins',
    rating: 4,
    text: 'I love the premium feel of the brand and the fact that everything is 100% natural. Shipping was fast too!',
    image: 'https://picsum.photos/seed/sarah/100/100'
  }
];
