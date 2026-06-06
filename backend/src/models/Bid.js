import mongoose from 'mongoose';

const bidSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  bidder: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: 1
  }
}, { timestamps: true });

// A user can place multiple bids, but we often want to sort by highest amount
bidSchema.index({ product: 1, amount: -1 });
bidSchema.index({ bidder: 1 });

const Bid = mongoose.model('Bid', bidSchema);
export default Bid;
