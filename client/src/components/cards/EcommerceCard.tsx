import React, { useState } from 'react';
import { 
  ShoppingCart, 
  Heart, 
  Star, 
  MapPin, 
  Clock, 
  Truck, 
  Phone, 
  Mail, 
  Globe, 
  Facebook, 
  Instagram, 
  Twitter,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Search,
  Filter
} from 'lucide-react';

interface EcommerceCardProps {
  data: any;
  template: any;
}

const EcommerceCard: React.FC<EcommerceCardProps> = ({ data, template }) => {
  const [currentProduct, setCurrentProduct] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('products');
  const [isLiked, setIsLiked] = useState(false);

  const nextProduct = () => {
    setCurrentProduct((prev) => (prev + 1) % (data.products?.length || 1));
  };

  const prevProduct = () => {
    setCurrentProduct((prev) => (prev - 1 + (data.products?.length || 1)) % (data.products?.length || 1));
  };

  return (
    <div 
      className="w-80 mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden"
      style={{
        background: template.theme.effects.gradient || template.theme.colors.background,
        color: template.theme.colors.text,
        fontFamily: template.theme.fonts.primary
      }}
    >
      {/* Header */}
      <div className="relative bg-gradient-to-r from-green-600 to-green-800 p-6">
        <div className="absolute top-4 right-4 flex space-x-2">
          <button className="p-2 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition-colors">
            <Search className="h-4 w-4 text-white" />
          </button>
          <button className="p-2 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition-colors">
            <Filter className="h-4 w-4 text-white" />
          </button>
        </div>
        
        <div className="text-center">
          <img 
            src={data.profilePic || 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'}
            alt={data.name}
            className="w-20 h-20 rounded-full mx-auto mb-3 border-4 border-white shadow-lg"
          />
          <h1 className="text-xl font-bold text-white mb-1">{data.name || 'Lisa Chen'}</h1>
          <p className="text-green-100 text-sm">{data.title || 'Store Owner'}</p>
          <p className="text-green-200 text-xs">{data.company || 'EcoFriendly Store'}</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-gray-50 border-b">
        <div className="flex">
          {['products', 'info', 'contact'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-4 py-3 text-sm font-medium capitalize transition-colors ${
                activeTab === tab
                  ? 'bg-green-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'products' && (
          <div className="space-y-4">
            {/* Product Carousel */}
            <div className="relative">
              <div className="bg-white rounded-xl p-4 shadow-lg">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-800">Featured Products</h3>
                  <div className="flex space-x-1">
                    <button onClick={prevProduct} className="p-1 bg-gray-100 rounded hover:bg-gray-200">
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button onClick={nextProduct} className="p-1 bg-gray-100 rounded hover:bg-gray-200">
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="w-32 h-32 bg-gray-200 rounded-lg mx-auto mb-3 flex items-center justify-center">
                    <img 
                      src={data.products?.[currentProduct]?.image || 'https://images.pexels.com/photos/3989821/pexels-photo-3989821.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'}
                      alt="Product"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-1">
                    {data.products?.[currentProduct]?.name || 'Product Name'}
                  </h4>
                  <p className="text-green-600 font-bold text-lg">
                    {data.products?.[currentProduct]?.price || '$24.99'}
                  </p>
                </div>
              </div>
            </div>

            {/* Product Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-1 bg-gray-100 rounded hover:bg-gray-200"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="px-3 py-1 bg-gray-100 rounded">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-1 bg-gray-100 rounded hover:bg-gray-200"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              
              <div className="flex space-x-2">
                <button 
                  onClick={() => setIsLiked(!isLiked)}
                  className={`p-2 rounded-lg transition-colors ${
                    isLiked ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Heart className="h-4 w-4" />
                </button>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-1">
                  <ShoppingCart className="h-4 w-4" />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'info' && (
          <div className="space-y-4">
            {/* Store Hours */}
            <div className="bg-white bg-opacity-20 rounded-xl p-4">
              <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                <Clock className="h-4 w-4 mr-2" />
                Store Hours
              </h3>
              <div className="space-y-2">
                {(data.storeHours || []).map((hours: any, index: number) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="text-gray-600">{hours.day || 'Monday - Friday'}</span>
                    <span className="font-medium">{hours.hours || '9:00 AM - 7:00 PM'}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Info */}
            <div className="bg-white bg-opacity-20 rounded-xl p-4">
              <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                <Truck className="h-4 w-4 mr-2" />
                Shipping Information
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span>Free shipping on orders over $50</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-blue-500" />
                  <span>2-3 business days delivery</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="space-y-4">
            {/* Contact Information */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-white bg-opacity-20 rounded-lg">
                <Phone className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">{data.phone || '+1 (555) 456-7890'}</div>
                  <div className="text-sm text-gray-600">Phone</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-white bg-opacity-20 rounded-lg">
                <Mail className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">{data.email || 'lisa@store.com'}</div>
                  <div className="text-sm text-gray-600">Email</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-white bg-opacity-20 rounded-lg">
                <MapPin className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">{data.address || '123 Store Street'}</div>
                  <div className="text-sm text-gray-600">Address</div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">Follow Us</h3>
              <div className="flex space-x-4">
                <button className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Facebook className="h-5 w-5" />
                </button>
                <button className="p-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors">
                  <Instagram className="h-5 w-5" />
                </button>
                <button className="p-2 bg-blue-400 text-white rounded-lg hover:bg-blue-500 transition-colors">
                  <Twitter className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EcommerceCard;
