import React from 'react';
import { Package, Users, MapPin, Phone, Mail, Star } from 'lucide-react';
import { Product, buyers } from '../data/mockData';

interface SellPageProps {
  products: Product[];
  translations: Record<string, string>;
}

const SellPage: React.FC<SellPageProps> = ({ products, translations }) => {
  const [selectedProduct, setSelectedProduct] = React.useState('');
  const [quantity, setQuantity] = React.useState('');
  const [showBuyers, setShowBuyers] = React.useState(false);

  const selectedProductData = products.find(p => p.id === selectedProduct);
  const relevantBuyers = selectedProduct 
    ? buyers.filter(buyer => buyer.products.includes(selectedProduct))
    : [];

  const handleFindBuyers = () => {
    if (selectedProduct && quantity) {
      setShowBuyers(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <Package className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {translations.sellTitle}
          </h1>
          <p className="text-lg text-gray-600">
            Connect with verified buyers in your area
          </p>
        </div>

        {/* Sell Form */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Product Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {translations.selectProduct}
              </label>
              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200"
              >
                <option value="">{translations.selectProduct}</option>
                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name} (₹{product.price}/{product.unit})
                  </option>
                ))}
              </select>
            </div>

            {/* Quantity Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {translations.quantity} {selectedProductData && `(${selectedProductData.unit})`}
              </label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder={translations.enterQuantity}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200"
              />
            </div>
          </div>

          {/* Selected Product Display */}
          {selectedProductData && (
            <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center space-x-4">
                <img
                  src={selectedProductData.image}
                  alt={selectedProductData.name}
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {selectedProductData.name}
                  </h3>
                  <p className="text-green-600 font-medium">
                    Current Price: ₹{selectedProductData.price}/{selectedProductData.unit}
                  </p>
                  {quantity && (
                    <p className="text-sm text-gray-600">
                      Total Value: ₹{(parseFloat(quantity) * selectedProductData.price).toLocaleString()}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Find Buyers Button */}
          <div className="mt-8">
            <button
              onClick={handleFindBuyers}
              disabled={!selectedProduct || !quantity}
              className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <Users className="w-5 h-5" />
              <span>{translations.findBuyers}</span>
            </button>
          </div>
        </div>

        {/* Buyers Results */}
        {showBuyers && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center space-x-3 mb-6">
              <Users className="w-6 h-6 text-green-600" />
              <h2 className="text-2xl font-bold text-gray-900">
                {translations.potentialBuyers}
              </h2>
            </div>

            {relevantBuyers.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relevantBuyers.map((buyer) => (
                  <div 
                    key={buyer.id} 
                    className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-200"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {buyer.name}
                      </h3>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600">{buyer.rating}</span>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center space-x-2 text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{buyer.location}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Phone className="w-4 h-4" />
                        <span className="text-sm">{buyer.phone}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Mail className="w-4 h-4" />
                        <span className="text-sm">{buyer.email}</span>
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <button className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg font-medium transition-colors duration-200">
                        {translations.contactBuyer}
                      </button>
                      <button className="px-4 py-2 border border-green-600 text-green-600 hover:bg-green-50 rounded-lg font-medium transition-colors duration-200">
                        <Phone className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                <Users className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p>No buyers found for this product in your area.</p>
                <p className="text-sm mt-2">Try expanding your search radius or check back later.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SellPage;