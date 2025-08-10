import React from 'react';
import { ArrowLeft, TrendingUp, MapPin, Phone, Mail, Star, Users } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Product, buyers } from '../data/mockData';

interface ProductDetailProps {
  product: Product;
  translations: Record<string, string>;
  onBack: () => void;
  onNavigate: (page: string, data?: any) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({
  product,
  translations,
  onBack,
  onNavigate
}) => {
  const [showBuyers, setShowBuyers] = React.useState(false);

  const currentPrice = product.priceHistory[product.priceHistory.length - 1]?.price || product.price;
  const relevantBuyers = buyers.filter(buyer => 
    buyer.products.includes(product.id)
  );

  // Format chart data
  const chartData = product.priceHistory.map(point => ({
    date: new Date(point.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    price: point.price
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="text-sm text-gray-600">{label}</p>
          <p className="text-sm font-semibold text-green-600">
            ₹{payload[0].value} per {product.unit}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-green-700 transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>{translations.back}</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Info */}
          <div>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="aspect-w-16 aspect-h-12">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-80 object-cover"
                />
              </div>
              
              <div className="p-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                  {product.name}
                </h1>
                
                <div className="flex items-baseline space-x-3 mb-6">
                  <span className="text-4xl font-bold text-green-600">
                    ₹{currentPrice}
                  </span>
                  <span className="text-lg text-gray-500">
                    per {product.unit}
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <TrendingUp className="w-5 h-5" />
                    <span>Updated today</span>
                  </div>
                  
                  <button
                    onClick={() => setShowBuyers(true)}
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-200 flex items-center justify-center space-x-2 hover:shadow-lg"
                  >
                    <Users className="w-5 h-5" />
                    <span>{translations.buyNow}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Price Chart */}
          <div>
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {translations.priceHistory}
              </h2>
              
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis 
                      dataKey="date" 
                      stroke="#666"
                      fontSize={12}
                      tickLine={false}
                    />
                    <YAxis 
                      stroke="#666"
                      fontSize={12}
                      tickLine={false}
                      tickFormatter={(value) => `₹${value}`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Line 
                      type="monotone" 
                      dataKey="price" 
                      stroke="#16a34a" 
                      strokeWidth={3}
                      dot={{ fill: '#16a34a', strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6, stroke: '#16a34a', strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">
                    ₹{Math.min(...product.priceHistory.map(p => p.price))}
                  </p>
                  <p className="text-sm text-gray-500">30-day low</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-orange-600">
                    ₹{Math.max(...product.priceHistory.map(p => p.price))}
                  </p>
                  <p className="text-sm text-gray-500">30-day high</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-600">
                    ₹{Math.round(product.priceHistory.reduce((sum, p) => sum + p.price, 0) / product.priceHistory.length)}
                  </p>
                  <p className="text-sm text-gray-500">30-day avg</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Buyers Modal */}
      {showBuyers && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen p-4 text-center sm:block sm:p-0">
            <div 
              className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
              onClick={() => setShowBuyers(false)}
            ></div>

            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
              <div className="bg-white px-6 pt-6 pb-4 sm:p-8 sm:pb-4">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">
                    {translations.availableBuyers}
                  </h3>
                  <button
                    onClick={() => setShowBuyers(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-h-96 overflow-y-auto">
                  {relevantBuyers.map((buyer) => (
                    <div key={buyer.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-200">
                      <div className="flex justify-between items-start mb-4">
                        <h4 className="text-lg font-semibold text-gray-900">
                          {buyer.name}
                        </h4>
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

                      <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg font-medium transition-colors duration-200">
                        {translations.contactBuyer}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;