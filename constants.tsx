
import React from 'react';
import { Smartphone, Gamepad2, Headphones, Home, Truck, ShieldCheck, RefreshCcw, Star } from 'lucide-react';
import { Product, Category, Review } from './types';

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Smart Gadgets', icon: 'Smartphone', color: '#6C3BFF' },
  { id: '2', name: 'Gaming Gear', icon: 'Gamepad2', color: '#FF2E9A' },
  { id: '3', name: 'Mobile Accessories', icon: 'Headphones', color: '#6C3BFF' },
  { id: '4', name: 'Smart Home', icon: 'Home', color: '#FF2E9A' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Nebula X1 Smartphone',
    price: 899,
    originalPrice: 1099,
    image: 'https://picsum.photos/seed/phone1/600/600',
    category: 'Smart Gadgets',
    tag: 'Trending',
    rating: 4.8
  },
  {
    id: 'p2',
    name: 'Titan Pro Gaming Mouse',
    price: 79,
    image: 'https://picsum.photos/seed/mouse1/600/600',
    category: 'Gaming Gear',
    tag: 'Hot',
    rating: 4.9
  },
  {
    id: 'p3',
    name: 'SonicWave Wireless Earbuds',
    price: 149,
    originalPrice: 199,
    image: 'https://picsum.photos/seed/buds1/600/600',
    category: 'Mobile Accessories',
    tag: 'Sale',
    rating: 4.7
  },
  {
    id: 'p4',
    name: 'Aura RGB Smart Bulb Kit',
    price: 45,
    image: 'https://picsum.photos/seed/bulb1/600/600',
    category: 'Smart Home',
    rating: 4.5
  },
  {
    id: 'p5',
    name: 'Zenith OLED Laptop',
    price: 1299,
    image: 'https://picsum.photos/seed/laptop1/600/600',
    category: 'Smart Gadgets',
    tag: 'New',
    rating: 5.0
  },
  {
    id: 'p6',
    name: 'Vortex Mechanical Keyboard',
    price: 129,
    originalPrice: 159,
    image: 'https://picsum.photos/seed/kb1/600/600',
    category: 'Gaming Gear',
    tag: 'Limited',
    rating: 4.9
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Alex Rivera',
    role: 'Tech Enthusiast',
    avatar: 'https://i.pravatar.cc/150?u=alex',
    rating: 5,
    comment: "The build quality of Nebula X1 is insane. GadgetZY is my go-to for all futuristic tech upgrades."
  },
  {
    id: 'r2',
    name: 'Sarah Chen',
    role: 'Professional Gamer',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    rating: 5,
    comment: "Shipping was surprisingly fast! The Titan Pro mouse actually improved my flick shots. 10/10."
  },
  {
    id: 'r3',
    name: 'Marcus Thorne',
    role: 'UI Designer',
    avatar: 'https://i.pravatar.cc/150?u=marcus',
    rating: 4,
    comment: "Beautiful aesthetic and great customer support. The smart home gear integrated perfectly with the GadgetZY ecosystem."
  }
];

export const BENEFITS = [
  { icon: <Truck className="w-8 h-8 text-[#6C3BFF]" />, title: 'Fast Delivery', desc: 'Free 2-day shipping on orders over $50.' },
  { icon: <ShieldCheck className="w-8 h-8 text-[#FF2E9A]" />, title: 'Secure Payment', desc: 'Military-grade encryption for all transactions.' },
  { icon: <Star className="w-8 h-8 text-[#6C3BFF]" />, title: '1-Year Warranty', desc: 'Full coverage for any manufacturer defects.' },
  { icon: <RefreshCcw className="w-8 h-8 text-[#FF2E9A]" />, title: 'Easy Returns', desc: '30-day no-questions-asked return policy.' },
];
