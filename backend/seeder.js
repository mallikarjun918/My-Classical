import mongoose from 'mongoose';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import User from './src/models/User.js';
import Product from './src/models/Product.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// We need to read the mock data from the frontend folder
// Since it's a JS file exporting a constant, we'll import it dynamically or read it.
// Actually, I can just require it if I bypass the module system, but since we use 'type: module', 
// I'll dynamically import it from the absolute path.
const frontendDataPath = path.join(__dirname, '../frontend/src/data/mockAuctions.js');

const importData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for Seeding...');

    // Wipe the existing database collections
    await Product.deleteMany();
    await User.deleteMany();
    console.log('Existing Data Cleared.');

    // 1. Create a dummy Admin/Seller user to own all the mock products
    const adminUser = await User.create({
      fullName: 'VintageVault Admin',
      email: 'admin@vintagevault.com',
      password: 'password123',
      role: 'admin',
      isVerified: true
    });
    console.log('Admin User Created:', adminUser._id);

    // 2. Import the massive mock data array dynamically
    // Using a dynamic import for a .js file that exports a constant
    // We add a timestamp to bypass node's module caching just in case
    const mockModule = await import(`file://${frontendDataPath}?update=${Date.now()}`);
    const mockAuctions = mockModule.mockAuctions;

    console.log(`Found ${mockAuctions.length} mock products to migrate...`);

    // 3. Transform the mock data to match our Mongoose Schema
    const productsToInsert = mockAuctions.map(item => ({
      title: item.title,
      description: item.description,
      category: item.category,
      condition: item.condition || 'Excellent', // Fallback
      images: item.images,
      startingBid: item.startingBid,
      currentBid: item.currentBid,
      endDate: new Date(item.endDate),
      status: 'active',
      seller: adminUser._id, // Assign all imported products to the admin
      bidsCount: item.bids,
      rating: item.seller?.rating || 4.5
    }));

    // 4. Insert all transformed products into MongoDB
    await Product.insertMany(productsToInsert);
    console.log(`Successfully migrated ${productsToInsert.length} products to MongoDB!`);

    process.exit();
  } catch (error) {
    console.error(`Error with data migration: ${error.message}`);
    process.exit(1);
  }
};

importData();
