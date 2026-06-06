import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Product title is required'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Product description is required'],
  },
  category: {
    type: String,
    required: true,
    enum: ['Vintage Cars', 'Vintage Bikes', 'Laptops', 'Vintage Watches', 'Rare Coins', 'Antique Furniture', 'Collectibles', 'Sports Memorabilia'],
  },
  condition: {
    type: String,
    required: true,
    enum: ['New', 'Like New', 'Excellent', 'Good', 'Fair', 'Restored'],
    default: 'Excellent'
  },
  images: [{
    type: String,
    required: true
  }],
  startingBid: {
    type: Number,
    required: true,
    min: 1
  },
  currentBid: {
    type: Number,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'ended', 'cancelled'],
    default: 'active'
  },
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // Cached aggregate data for performance
  bidsCount: {
    type: Number,
    default: 0
  },
  rating: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

// Index for faster queries
productSchema.index({ category: 1, status: 1 });
productSchema.index({ endDate: 1 });
productSchema.index({ seller: 1 });

const Product = mongoose.model('Product', productSchema);
export default Product;
