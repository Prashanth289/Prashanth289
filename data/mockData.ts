import type { Plant, Service, Order, CultivationArticle, PaymentMethod } from '../types';

export const services: Service[] = [
  { id: 'seeds', name: 'Seeds', imageUrl: 'https://i.imgur.com/8r2J5jG.jpg' },
  { id: 'seedlings', name: 'Seedlings', imageUrl: 'https://i.imgur.com/jI5vJ7k.jpg' },
  { id: 'machinery', name: 'Machinery', imageUrl: 'https://i.imgur.com/fpld5mm.jpg' },
  { id: 'hire-worker', name: 'Hire Worker', imageUrl: 'https://i.imgur.com/Am5z7oM.jpg' },
  { id: 'cultivation', name: 'Cultivation process', imageUrl: 'https://i.imgur.com/4Y01iQy.jpg' },
  { id: 'disease', name: 'Crop disease solution', imageUrl: 'https://i.imgur.com/r3xPNbY.jpg' },
];

export const featuredProducts: Plant[] = [
  { id: 1, name: 'Rice Seeds', category: 'seeds', price: 150, unit: 'kg', imageUrl: 'https://i.imgur.com/xVf5d2k.png', isBookmarked: true, description: 'High quality rice seeds for a bountiful harvest.', rating: 4.9, reviews: 258, stock: true, variant: '(BRRI Rice)', relatedImages: ['https://i.imgur.com/Q3f0V7M.png', 'https://i.imgur.com/xVf5d2k.png', 'https://i.imgur.com/cOFb3vP.png', 'https://i.imgur.com/8r2J5jG.jpg'] },
  { id: 2, name: 'Lime', category: 'seedlings', price: 30, unit: 'pcs', imageUrl: 'https://i.imgur.com/cOFb3vP.png', isBookmarked: false, description: 'Fresh and juicy limes, grown organically.', rating: 4.9, reviews: 192, stock: true, relatedImages: [] },
  { id: 3, name: 'Tractor', category: 'machinery', price: 700, unit: 'day', imageUrl: 'https://i.imgur.com/2aTV4ps.png', isBookmarked: false, description: 'Tractors are essential necessity of farming by providing machine power for performing farm tasks. In addition to routine lawn care, tractors can be used for performing many other tasks...', rating: 4.9, reviews: 86, stock: true, relatedImages: ['https://i.imgur.com/fpld5mm.jpg', 'https://i.imgur.com/Am5z7oM.jpg', 'https://i.imgur.com/2aTV4ps.png'] },
  { id: 4, name: 'Bean Seeds', category: 'seeds', price: 70, unit: 'kg', imageUrl: 'https://i.imgur.com/Q3f0V7M.png', isBookmarked: false, description: 'Premium bean seeds for healthy and delicious beans.', rating: 4.8, reviews: 150, stock: true, relatedImages: [] },
];

export const seeds: Plant[] = [
    { id: 1, name: 'Rice Seeds', category: 'seeds', price: 150, unit: 'kg', imageUrl: 'https://i.imgur.com/xVf5d2k.png', isBookmarked: true, description: '...', rating: 4.9, reviews: 258, stock: true, variant: '(BRRI Rice)', relatedImages: [] },
    { id: 5, name: 'Almond Seeds', category: 'seeds', price: 120, unit: 'kg', imageUrl: 'https://i.imgur.com/A6OLhL3.png', isBookmarked: false, description: '...', rating: 4.9, reviews: 258, stock: true, relatedImages: [] },
    { id: 6, name: 'Pumpkin Seeds', category: 'seeds', price: 120, unit: 'kg', imageUrl: 'https://i.imgur.com/BfA29x1.png', isBookmarked: false, description: '...', rating: 4.9, reviews: 258, stock: true, relatedImages: [] },
    { id: 7, name: 'Wheat Seeds', category: 'seeds', price: 100, unit: 'kg', imageUrl: 'https://i.imgur.com/gO0wB4B.png', isBookmarked: false, description: '...', rating: 4.9, reviews: 258, stock: true, relatedImages: [] },
    { id: 4, name: 'Bean Seeds', category: 'seeds', price: 70, unit: 'kg', imageUrl: 'https://i.imgur.com/Q3f0V7M.png', isBookmarked: false, description: '...', rating: 4.9, reviews: 258, stock: true, relatedImages: [] },
    { id: 8, name: 'Corn Seeds', category: 'seeds', price: 70, unit: 'kg', imageUrl: 'https://i.imgur.com/eBvs5dM.png', isBookmarked: false, description: '...', rating: 4.9, reviews: 258, stock: true, relatedImages: [] },
];

export const seedlings: Plant[] = [
    { id: 9, name: 'Garlic', category: 'seedlings', price: 5, unit: 'pcs', imageUrl: 'https://i.imgur.com/3Z4w1Zq.png', isBookmarked: false, description: '...', rating: 4.9, reviews: 192, stock: true, relatedImages: [] },
    { id: 10, name: 'Onion', category: 'seedlings', price: 5, unit: 'pcs', imageUrl: 'https://i.imgur.com/sEVw5dC.png', isBookmarked: false, description: '...', rating: 4.9, reviews: 192, stock: true, relatedImages: [] },
    { id: 11, name: 'Mango', category: 'seedlings', price: 80, unit: 'pcs', imageUrl: 'https://i.imgur.com/dKluHIL.png', isBookmarked: false, description: '...', rating: 4.9, reviews: 192, stock: true, relatedImages: [] },
    { id: 2, name: 'Lime', category: 'seedlings', price: 30, unit: 'pcs', imageUrl: 'https://i.imgur.com/cOFb3vP.png', isBookmarked: false, description: '...', rating: 4.9, reviews: 192, stock: true, relatedImages: [] },
];

export const machinery: Plant[] = [
    { id: 12, name: 'Power Tiller', category: 'machinery', price: 300, unit: 'day', imageUrl: 'https://i.imgur.com/lZ2yQzP.png', isBookmarked: false, description: '...', rating: 4.9, reviews: 86, stock: true, relatedImages: [] },
    { id: 13, name: 'Rice Transplanter', category: 'machinery', price: 600, unit: 'day', imageUrl: 'https://i.imgur.com/qRkG2pE.png', isBookmarked: false, description: '...', rating: 4.9, reviews: 86, stock: true, relatedImages: [] },
    { id: 14, name: 'Thresher Machine', category: 'machinery', price: 500, unit: 'day', imageUrl: 'https://i.imgur.com/j5wJ7xR.png', isBookmarked: false, description: '...', rating: 4.9, reviews: 86, stock: true, relatedImages: [] },
    { id: 15, name: 'Combine Harvester', category: 'machinery', price: 800, unit: 'day', imageUrl: 'https://i.imgur.com/5g2E8zK.png', isBookmarked: false, description: '...', rating: 4.9, reviews: 86, stock: true, relatedImages: [] },
];

export const activeOrder: Order = {
    id: '#64584678093',
    items: [],
    total: 0,
    date: 'Feb 15, 2023',
    status: ['Order Confirmed', 'Packed', 'Shipped'],
    estimatedDelivery: 'Feb 15, 2023'
};

export const cultivationArticles: CultivationArticle[] = [
    {
        id: 'rice-cultivation',
        title: 'Rice Cultivation',
        category: 'Crops',
        imageUrl: 'https://i.imgur.com/eB3lPh1.png',
        date: 'Feb 12, 2023',
        shortDescription: 'Bangladesh, has a chiefly an agrarian economy where rice is...',
        content: [
            { type: 'paragraph', text: 'Bangladesh, has a chiefly an agrarian economy where the climate condition is the dominant crop. The climatic condition in Bangladesh also enables the year-round production of rice. Thus, rice is an integral part of the dietary culture and the main source of nutrition for the people. Also, rice production is the major source of income in rural areas.' },
            { type: 'heading', text: 'Present status of rice cultivation in Bangladesh' },
            { type: 'paragraph', text: 'Bangladesh has a tropical climate with considerable variation in climatic parameters, such as temperature and rainfall. The total area of the country is 14.86 million (147,570 square kilometers), and the cultivable area is around 8.52 million hectares, which is 60 percent of the total land.' },
        ],
    },
    {
        id: 'wheat-cultivation',
        title: 'Wheat Cultivation',
        category: 'Crops',
        imageUrl: 'https://i.imgur.com/6cE8i9Q.png',
        date: 'Feb 13, 2023',
        shortDescription: 'Wheat is a cereal grain, which is a worldwide staple food...',
        content: []
    }
];

export const paymentMethods: PaymentMethod[] = [
    { id: 'cod', name: 'Cash on delivery', iconUrl: 'https://i.imgur.com/XG19j3x.png'},
    { id: 'bkash', name: 'bKash', iconUrl: 'https://i.imgur.com/DkXJ9Yy.png'},
    { id: 'rocket', name: 'Rocket', iconUrl: 'https://i.imgur.com/p3nLqgC.png'},
    { id: 'nagad', name: 'Nagad', iconUrl: 'https://i.imgur.com/a5r2FNB.png'},
    { id: 'upay', name: 'Upay', iconUrl: 'https://i.imgur.com/BGyFjSg.png'},
    { id: 'mcash', name: 'mCash', iconUrl: 'https://i.imgur.com/qkBJv3y.png'},
    { id: 'mastercard', name: 'Mastercard', iconUrl: 'https://i.imgur.com/i9E9xNQ.png'},
    { id: 'visa', name: 'Visa', iconUrl: 'https://i.imgur.com/bTf52OD.png'},
];
