import React from 'react';
import { TrendingUp, TrendingDown, Eye } from 'lucide-react';
import { Product } from '../data/mockData';

interface ProductCardProps {
  product: Product;
  translations: Record<string, string>;
  onViewDetails: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  translations,
  onViewDetails
}) => {
  // Calculate price trend (comparing current price with 7 days ago)
  const currentPrice = product.priceHistory[product.priceHistory.length - 1]?.price || product.price;
  const weekAgoPrice = product.priceHistory[product.priceHistory.length - 7]?.price || product.price;
  const priceChange = ((currentPrice - weekAgoPrice) / weekAgoPrice) * 100;

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      {/* Product Image */}
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Price Change Badge */}
        <div className="absolute top-3 right-3">
          <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${
            priceChange >= 0 
              ? 'bg-green-500 text-white' 
              : 'bg-red-500 text-white'
          }`}>
            {priceChange >= 0 ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            <span>{Math.abs(priceChange).toFixed(1)}%</span>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-green-700 transition-colors duration-200">
            {product.name}
          </h3>
        </div>

        {/* Current Price */}
        <div className="mb-4">
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-green-600">
              ₹{currentPrice}
            </span>
            <span className="text-sm text-gray-500">
              per {product.unit}
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            {translations.currentPrice}
          </p>
        </div>

        {/* Mini Price Chart Visualization */}
        <div className="mb-4">
          <div className="h-8 flex items-end space-x-1 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
            {product.priceHistory.slice(-7).map((point, index) => {
              const height = (point.price / Math.max(...product.priceHistory.slice(-7).map(p => p.price))) * 100;
              return (
                <div
                  key={index}
                  className="flex-1 bg-gradient-to-t from-green-500 to-green-300 rounded-t-sm"
                  style={{ height: `${height}%` }}
                />
              );
            })}
          </div>
          <p className="text-xs text-gray-400 mt-1">7-day trend</p>
        </div>

        {/* Action Button */}
        <button
          onClick={onViewDetails}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2 group-hover:shadow-lg"
        >
          <Eye className="w-4 h-4" />
          <span>{translations.viewDetails}</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;