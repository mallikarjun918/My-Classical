import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, X, Image as ImageIcon, DollarSign, Tag, Info, AlertCircle } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';

const Sell = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [images, setImages] = useState([]);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Vintage Watches',
    condition: 'Excellent',
    startingBid: '',
    duration: '7',
  });

  const categories = [
    'Vintage Watches', 'Rare Coins', 'Antique Furniture', 'Collectibles', 'Sports Memorabilia', 'Laptops'
  ];

  const conditions = [
    'New', 'Like New', 'Excellent', 'Good', 'Fair', 'Restored'
  ];

  // Handle Drag & Drop
  const onDrop = useCallback((acceptedFiles) => {
    // In a real app, you would upload to Cloudinary here.
    // For now, we'll create local preview URLs.
    if (images.length + acceptedFiles.length > 5) {
      toast.error("You can only upload up to 5 images");
      return;
    }

    const newImages = acceptedFiles.map(file => Object.assign(file, {
      preview: URL.createObjectURL(file)
    }));
    
    setImages(prev => [...prev, ...newImages]);
  }, [images]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    maxSize: 5242880, // 5MB
  });

  const removeImage = (idxToRemove) => {
    setImages(images.filter((_, index) => index !== idxToRemove));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.title || !formData.description || !formData.startingBid) {
      toast.error("Please fill in all required fields.");
      return;
    }
    if (images.length === 0) {
      toast.error("Please upload at least one image.");
      return;
    }

    setIsSubmitting(true);

    // Simulate API Call / Cloudinary Upload
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Item successfully listed for auction!");
      navigate('/');
    }, 2000);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Sell an Item</h1>
          <p className="text-gray-600">List your premium item on our global luxury marketplace.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Photos Section */}
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <ImageIcon className="w-5 h-5 mr-2 text-primary-600" />
              Upload Photos
            </h2>
            <p className="text-sm text-gray-500 mb-4">
              Add up to 5 high-quality images. The first image will be the cover.
            </p>

            {/* Dropzone */}
            <div 
              {...getRootProps()} 
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors
                ${isDragActive ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'}`}
            >
              <input {...getInputProps()} />
              <div className="flex flex-col items-center justify-center">
                <UploadCloud className={`w-12 h-12 mb-3 ${isDragActive ? 'text-primary-600' : 'text-gray-400'}`} />
                <p className="text-sm font-medium text-gray-900">
                  {isDragActive ? "Drop the files here..." : "Drag & drop photos here"}
                </p>
                <p className="text-xs text-gray-500 mt-1">or click to browse from your device</p>
              </div>
            </div>

            {/* Image Previews */}
            {images.length > 0 && (
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {images.map((file, idx) => (
                  <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-gray-200 group">
                    <img src={file.preview} alt="preview" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); removeImage(idx); }}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    {idx === 0 && (
                      <div className="absolute bottom-0 inset-x-0 bg-primary-600 text-white text-[10px] text-center py-1 font-bold">
                        COVER
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Item Details */}
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200 space-y-6">
            <h2 className="text-lg font-bold text-gray-900 flex items-center">
              <Info className="w-5 h-5 mr-2 text-primary-600" />
              Item Details
            </h2>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Listing Title <span className="text-red-500">*</span></label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Rolex Submariner 1990 Excellent Condition"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                maxLength="70"
              />
              <p className="text-xs text-gray-500 mt-1 text-right">{formData.title.length}/70</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description <span className="text-red-500">*</span></label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="5"
                placeholder="Describe the item's history, authenticity, flaws, and measurements..."
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              ></textarea>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category <span className="text-red-500">*</span></label>
                <div className="relative">
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 appearance-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  >
                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                  <Tag className="absolute right-3 top-3 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Condition <span className="text-red-500">*</span></label>
                <select
                  name="condition"
                  value={formData.condition}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  {conditions.map(cond => <option key={cond} value={cond}>{cond}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Pricing & Duration */}
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200 space-y-6">
            <h2 className="text-lg font-bold text-gray-900 flex items-center mb-4">
              <DollarSign className="w-5 h-5 mr-2 text-primary-600" />
              Pricing & Auction Format
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Starting Bid (USD) <span className="text-red-500">*</span></label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">$</span>
                  <input
                    type="number"
                    name="startingBid"
                    value={formData.startingBid}
                    onChange={handleChange}
                    placeholder="0.00"
                    min="1"
                    className="w-full border border-gray-300 rounded-lg pl-8 pr-4 py-2.5 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Auction Duration <span className="text-red-500">*</span></label>
                <select
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="1">1 Day</option>
                  <option value="3">3 Days</option>
                  <option value="5">5 Days</option>
                  <option value="7">7 Days</option>
                  <option value="14">14 Days</option>
                </select>
              </div>
            </div>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start mt-4">
              <AlertCircle className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-yellow-800">
                A 5% final value fee will be deducted from your payout when the item sells. Listing is completely free.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end space-x-4 pt-4">
            <button 
              type="button" 
              onClick={() => navigate(-1)}
              className="px-6 py-3 font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="px-8 py-3 font-bold text-white bg-primary-600 rounded-lg hover:bg-primary-700 shadow-md hover:shadow-lg transition-all disabled:opacity-70 flex items-center"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  Publishing Listing...
                </>
              ) : (
                "List Item for Auction"
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Sell;
