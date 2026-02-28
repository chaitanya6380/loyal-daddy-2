import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'ld-premium-01',
    name: 'The Signature Blend',
    description: '75% Kadaknath Black Chicken & 25% Organic Vegetables. The ultimate high-protein nutrition for your loyal companion.',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&q=80&w=800',
    ingredients: ['75% Kadaknath Black Chicken', '25% Organic Vegetables', 'No Fillers', 'No Chemicals'],
    benefits: ['Muscle Strength', 'Better Digestion', 'Shiny Coat', 'Strong Immunity']
  }
];

export const TESTIMONIALS = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: 'Golden Retriever Owner',
    content: "Since switching to Loyal Daddy, Max's energy levels have skyrocketed. His coat has never looked shinier!",
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'German Shepherd Breeder',
    content: 'The quality of the Kadaknath chicken is evident. It is rare to find dog food this pure and nutrient-dense.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=michael'
  }
];
