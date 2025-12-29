export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  description: string;
  category: string;
  rating: number;
  reviews: number;
  sizes?: string[];
  colors?: string[];
  inStock: boolean;
}

export const categories = [
  { id: 'clothing', name: 'Clothing', icon: '👕' },
  { id: 'shoes', name: 'Shoes', icon: '👟' },
  { id: 'accessories', name: 'Accessories', icon: '👜' },
  { id: 'electronics', name: 'Electronics', icon: '📱' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Classic White T-Shirt',
    price: 29.99,
    originalPrice: 39.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&h=800&fit=crop',
    ],
    description: 'Premium quality cotton t-shirt with a comfortable fit. Perfect for everyday wear. Made from 100% organic cotton.',
    category: 'clothing',
    rating: 4.5,
    reviews: 128,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Black', 'Navy', 'Gray'],
    inStock: true,
  },
  {
    id: '2',
    name: 'Slim Fit Denim Jeans',
    price: 79.99,
    originalPrice: 99.99,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&h=800&fit=crop',
    ],
    description: 'Classic slim fit jeans with a modern cut. Durable denim that gets better with age. Perfect for casual and smart casual occasions.',
    category: 'clothing',
    rating: 4.7,
    reviews: 256,
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Blue', 'Black', 'Light Blue'],
    inStock: true,
  },
  {
    id: '3',
    name: 'Leather Sneakers',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&h=800&fit=crop',
    ],
    description: 'Premium leather sneakers with cushioned insoles for all-day comfort. Stylish design that pairs with any outfit.',
    category: 'shoes',
    rating: 4.8,
    reviews: 342,
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: ['White', 'Black', 'Brown'],
    inStock: true,
  },
  {
    id: '4',
    name: 'Running Shoes',
    price: 99.99,
    originalPrice: 129.99,
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop',
    ],
    description: 'High-performance running shoes with advanced cushioning technology. Perfect for jogging, training, and everyday athletic activities.',
    category: 'shoes',
    rating: 4.6,
    reviews: 189,
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: ['Black', 'White', 'Blue', 'Red'],
    inStock: true,
  },
  {
    id: '5',
    name: 'Leather Crossbody Bag',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=800&fit=crop',
    ],
    description: 'Elegant leather crossbody bag with adjustable strap. Spacious interior with multiple compartments. Perfect for daily essentials.',
    category: 'accessories',
    rating: 4.4,
    reviews: 95,
    colors: ['Brown', 'Black', 'Tan'],
    inStock: true,
  },
  {
    id: '6',
    name: 'Classic Watch',
    price: 199.99,
    originalPrice: 249.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&h=800&fit=crop',
    ],
    description: 'Timeless classic watch with leather strap. Precision movement and elegant design. A perfect accessory for any occasion.',
    category: 'accessories',
    rating: 4.9,
    reviews: 412,
    colors: ['Silver', 'Gold', 'Rose Gold'],
    inStock: true,
  },
  {
    id: '7',
    name: 'Wireless Headphones',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop',
    ],
    description: 'Premium wireless headphones with noise cancellation. Crystal clear sound quality and comfortable over-ear design. 30-hour battery life.',
    category: 'electronics',
    rating: 4.7,
    reviews: 523,
    colors: ['Black', 'White', 'Blue'],
    inStock: true,
  },
  {
    id: '8',
    name: 'Smartphone',
    price: 699.99,
    originalPrice: 799.99,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=800&h=800&fit=crop',
    ],
    description: 'Latest generation smartphone with advanced camera system, powerful processor, and stunning display. All-day battery life.',
    category: 'electronics',
    rating: 4.8,
    reviews: 678,
    colors: ['Black', 'White', 'Blue', 'Purple'],
    inStock: true,
  },
  {
    id: '9',
    name: 'Cotton Hoodie',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=800&h=800&fit=crop',
    ],
    description: 'Comfortable cotton hoodie with soft fleece lining. Perfect for cool weather. Available in multiple colors.',
    category: 'clothing',
    rating: 4.5,
    reviews: 201,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Gray', 'Black', 'Navy', 'Green'],
    inStock: true,
  },
  {
    id: '10',
    name: 'Formal Dress Shirt',
    price: 49.99,
    originalPrice: 69.99,
    image: 'https://images.unsplash.com/photo-1603252109612-24fa03d145c8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    images: [
      'https://images.unsplash.com/photo-1603252109612-24fa03d145c8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1603252109612-24fa03d145c8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    ],
    description: 'Crisp formal dress shirt made from premium cotton. Perfect for business and formal occasions. Wrinkle-resistant fabric.',
    category: 'clothing',
    rating: 4.6,
    reviews: 167,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Light Blue', 'Pink'],
    inStock: true,
  },
  {
    id: '11',
    name: 'Canvas Backpack',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&h=800&fit=crop',
    ],
    description: 'Durable canvas backpack with multiple compartments. Perfect for school, work, or travel. Water-resistant material.',
    category: 'accessories',
    rating: 4.3,
    reviews: 134,
    colors: ['Navy', 'Black', 'Gray', 'Green'],
    inStock: true,
  },
  {
    id: '12',
    name: 'Laptop',
    price: 999.99,
    originalPrice: 1199.99,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&h=800&fit=crop',
    ],
    description: 'High-performance laptop with stunning display and powerful processor. Perfect for work, creativity, and entertainment.',
    category: 'electronics',
    rating: 4.9,
    reviews: 445,
    colors: ['Silver', 'Space Gray'],
    inStock: true,
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Fashion Enthusiast',
    content: 'Amazing quality and fast shipping! I\'ve ordered multiple items and they all exceeded my expectations.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Tech Reviewer',
    content: 'The electronics I purchased are top-notch. Great prices and excellent customer service. Highly recommended!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Lifestyle Blogger',
    content: 'Love shopping here! The product selection is curated perfectly and the website is so easy to navigate.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
  },
];

