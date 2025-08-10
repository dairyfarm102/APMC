export interface Product {
  id: string;
  name: string;
  category: 'vegetables' | 'spices' | 'flowers' | 'grains' | 'fruits';
  price: number;
  unit: string;
  image: string;
  priceHistory: { date: string; price: number }[];
}

export interface Buyer {
  id: string;
  name: string;
  phone: string;
  email: string;
  location: string;
  rating: number;
  products: string[];
}

export const categories = {
  vegetables: { 
    name: 'Vegetables', 
    nameKn: 'ತರಕಾರಿಗಳು',
    nameHi: 'सब्जियां',
    icon: '🥬'
  },
  spices: { 
    name: 'Spices', 
    nameKn: 'ಮಸಾಲೆಗಳು',
    nameHi: 'मसाले',
    icon: '🌶️'
  },
  flowers: { 
    name: 'Flowers', 
    nameKn: 'ಹೂವುಗಳು',
    nameHi: 'फूल',
    icon: '🌸'
  },
  grains: { 
    name: 'Grains', 
    nameKn: 'ಧಾನ್ಯಗಳು',
    nameHi: 'अनाज',
    icon: '🌾'
  },
  fruits: { 
    name: 'Fruits', 
    nameKn: 'ಹಣ್ಣುಗಳು',
    nameHi: 'फल',
    icon: '🍎'
  }
};

// Generate price history for last 30 days
const generatePriceHistory = (basePrice: number) => {
  const history = [];
  const today = new Date();
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const variation = (Math.random() - 0.5) * 0.3; // ±15% variation
    const price = Math.max(basePrice * (1 + variation), basePrice * 0.7);
    
    history.push({
      date: date.toISOString().split('T')[0],
      price: Math.round(price * 100) / 100
    });
  }
  
  return history;
};

export const products: Product[] = [
  // Vegetables
  {
    id: 'beans',
    name: 'Green Beans',
    category: 'vegetables',
    price: 45,
    unit: 'kg',
    image: 'https://images.pexels.com/photos/1656663/pexels-photo-1656663.jpeg',
    priceHistory: generatePriceHistory(45)
  },
  {
    id: 'tomato',
    name: 'Tomato',
    category: 'vegetables',
    price: 35,
    unit: 'kg',
    image: 'https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg',
    priceHistory: generatePriceHistory(35)
  },
  {
    id: 'onion',
    name: 'Onion',
    category: 'vegetables',
    price: 28,
    unit: 'kg',
    image: 'https://images.pexels.com/photos/533063/pexels-photo-533063.jpeg',
    priceHistory: generatePriceHistory(28)
  },
  {
    id: 'potato',
    name: 'Potato',
    category: 'vegetables',
    price: 22,
    unit: 'kg',
    image: 'https://images.pexels.com/photos/144248/potatoes-vegetables-erdfrucht-bio-144248.jpeg',
    priceHistory: generatePriceHistory(22)
  },
  
  // Spices
  {
    id: 'coffee',
    name: 'Coffee Beans',
    category: 'spices',
    price: 450,
    unit: 'kg',
    image: 'https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg',
    priceHistory: generatePriceHistory(450)
  },
  {
    id: 'pepper',
    name: 'Black Pepper',
    category: 'spices',
    price: 680,
    unit: 'kg',
    image: 'https://images.pexels.com/photos/1340116/pexels-photo-1340116.jpeg',
    priceHistory: generatePriceHistory(680)
  },
  {
    id: 'cardamom',
    name: 'Cardamom',
    category: 'spices',
    price: 1850,
    unit: 'kg',
    image: 'https://images.pexels.com/photos/4198024/pexels-photo-4198024.jpeg',
    priceHistory: generatePriceHistory(1850)
  },
  {
    id: 'turmeric',
    name: 'Turmeric',
    category: 'spices',
    price: 85,
    unit: 'kg',
    image: 'https://images.pexels.com/photos/1340116/pexels-photo-1340116.jpeg',
    priceHistory: generatePriceHistory(85)
  },
  
  // Flowers
  {
    id: 'jasmine',
    name: 'Jasmine',
    category: 'flowers',
    price: 180,
    unit: 'kg',
    image: 'https://images.pexels.com/photos/1458908/pexels-photo-1458908.jpeg',
    priceHistory: generatePriceHistory(180)
  },
  {
    id: 'rose',
    name: 'Rose',
    category: 'flowers',
    price: 120,
    unit: 'kg',
    image: 'https://images.pexels.com/photos/736230/pexels-photo-736230.jpeg',
    priceHistory: generatePriceHistory(120)
  },
  {
    id: 'marigold',
    name: 'Marigold',
    category: 'flowers',
    price: 65,
    unit: 'kg',
    image: 'https://images.pexels.com/photos/133472/pexels-photo-133472.jpeg',
    priceHistory: generatePriceHistory(65)
  },
  
  // Grains
  {
    id: 'rice',
    name: 'Rice',
    category: 'grains',
    price: 42,
    unit: 'kg',
    image: 'https://images.pexels.com/photos/33492/rice-white-grain-cereal.jpg',
    priceHistory: generatePriceHistory(42)
  },
  {
    id: 'wheat',
    name: 'Wheat',
    category: 'grains',
    price: 25,
    unit: 'kg',
    image: 'https://images.pexels.com/photos/265216/pexels-photo-265216.jpeg',
    priceHistory: generatePriceHistory(25)
  },
  {
    id: 'maize',
    name: 'Maize',
    category: 'grains',
    price: 18,
    unit: 'kg',
    image: 'https://images.pexels.com/photos/547263/pexels-photo-547263.jpeg',
    priceHistory: generatePriceHistory(18)
  },
  
  // Fruits
  {
    id: 'mango',
    name: 'Mango',
    category: 'fruits',
    price: 95,
    unit: 'kg',
    image: 'https://images.pexels.com/photos/918330/pexels-photo-918330.jpg',
    priceHistory: generatePriceHistory(95)
  },
  {
    id: 'banana',
    name: 'Banana',
    category: 'fruits',
    price: 32,
    unit: 'kg',
    image: 'https://images.pexels.com/photos/2316466/pexels-photo-2316466.jpeg',
    priceHistory: generatePriceHistory(32)
  },
  {
    id: 'papaya',
    name: 'Papaya',
    category: 'fruits',
    price: 28,
    unit: 'kg',
    image: 'https://images.pexels.com/photos/1068583/pexels-photo-1068583.jpeg',
    priceHistory: generatePriceHistory(28)
  }
];

export const buyers: Buyer[] = [
  {
    id: '1',
    name: 'Karnataka Wholesale Markets',
    phone: '+91 98765 43210',
    email: 'contact@kwm.com',
    location: 'Bangalore, Karnataka',
    rating: 4.8,
    products: ['tomato', 'onion', 'potato', 'beans']
  },
  {
    id: '2',
    name: 'South India Spice Traders',
    phone: '+91 98765 43211',
    email: 'info@sist.com',
    location: 'Mysore, Karnataka',
    rating: 4.6,
    products: ['coffee', 'pepper', 'cardamom', 'turmeric']
  },
  {
    id: '3',
    name: 'Fresh Flower Markets Ltd',
    phone: '+91 98765 43212',
    email: 'flowers@ffm.com',
    location: 'Hassan, Karnataka',
    rating: 4.7,
    products: ['jasmine', 'rose', 'marigold']
  },
  {
    id: '4',
    name: 'Grain Express Co',
    phone: '+91 98765 43213',
    email: 'orders@grainexpress.com',
    location: 'Hubli, Karnataka',
    rating: 4.5,
    products: ['rice', 'wheat', 'maize']
  },
  {
    id: '5',
    name: 'Premium Fruit Distributors',
    phone: '+91 98765 43214',
    email: 'sales@pfd.com',
    location: 'Mangalore, Karnataka',
    rating: 4.9,
    products: ['mango', 'banana', 'papaya']
  }
];