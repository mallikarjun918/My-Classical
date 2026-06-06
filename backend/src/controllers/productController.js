import Product from '../models/Product.js';

// @desc    Fetch all products (with optional category filtering)
// @route   GET /api/products
// @access  Public
export const getProducts = async (req, res) => {
  try {
    const keyword = req.query.keyword ? {
      title: {
        $regex: req.query.keyword,
        $options: 'i'
      }
    } : {};

    const categoryFilter = req.query.category ? { category: req.query.category } : {};

    const products = await Product.find({ ...keyword, ...categoryFilter })
      .populate('seller', 'fullName avatar rating')
      .sort({ createdAt: -1 });

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Fetch single product by ID
// @route   GET /api/products/:id
// @access  Public
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('seller', 'fullName avatar rating');

    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Create a product (Sell Item)
// @route   POST /api/products
// @access  Private
export const createProduct = async (req, res) => {
  try {
    const { title, description, category, condition, startingBid, endDate, images } = req.body;

    const product = new Product({
      title,
      description,
      category,
      condition,
      startingBid,
      currentBid: startingBid,
      endDate,
      images,
      seller: req.user._id, // Set automatically from auth middleware
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
