const mongoose = require('mongoose');
require('dotenv').config();
const MenuItem = require('./models/MenuItem');

const initialItems = [
  { name: 'Paneer Butter Masala', category: 'Veg Main', price: 220, emoji: '🍛', available: true, discount: 0 },
  { name: 'Dal Makhani', category: 'Veg Main', price: 180, emoji: '🫕', available: true, discount: 10 },
  { name: 'Chole Bhature', category: 'Veg Snacks', price: 130, emoji: '🫓', available: true, discount: 0 },
  { name: 'Chicken Biryani', category: 'Non-Veg Rice', price: 280, emoji: '🍚', available: true, discount: 15 },
  { name: 'Mutton Curry', category: 'Non-Veg Main', price: 350, emoji: '🍖', available: true, discount: 0 },
  { name: 'Veg Fried Rice', category: 'Veg Rice', price: 160, emoji: '🍳', available: true, discount: 0 },
  { name: 'Gulab Jamun', category: 'Desserts', price: 80, emoji: '🍮', available: true, discount: 0 },
  { name: 'Masala Chai', category: 'Beverages', price: 40, emoji: '🍵', available: true, discount: 0 },
  { name: 'Lassi', category: 'Beverages', price: 70, emoji: '🥛', available: false, discount: 0 },
  { name: 'Naan (2 pcs)', category: 'Breads', price: 60, emoji: '🫓', available: true, discount: 0 },
  { name: 'Samosa (4 pcs)', category: 'Veg Snacks', price: 60, emoji: '🔺', available: true, discount: 0 },
  { name: 'Chicken Tikka', category: 'Non-Veg Starters', price: 260, emoji: '🍗', available: true, discount: 20 },
];

async function seed() {
  try {
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/bhaiya_restaurant';
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    const count = await MenuItem.countDocuments();
    if (count === 0) {
      await MenuItem.insertMany(initialItems);
      console.log('Database seeded with initial menu items! ✅');
    } else {
      console.log('Database already has items, skipping seed.');
    }
    
    await mongoose.connection.close();
  } catch (err) {
    console.error('Seeding error:', err);
  }
}

seed();
