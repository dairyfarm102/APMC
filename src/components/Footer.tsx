import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

interface FooterProps {
  translations: Record<string, string>;
}

const Footer: React.FC<FooterProps> = ({ translations }) => {
  return (
    <footer className="bg-green-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <span className="text-green-900 font-bold">A</span>
              </div>
              <h3 className="text-lg font-semibold">APMC Market</h3>
            </div>
            <p className="text-green-100 text-sm leading-relaxed">
              Connecting farmers, traders, and buyers with real-time agricultural commodity prices and market information.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-green-100 hover:text-white text-sm transition-colors duration-200">
                  {translations.home}
                </a>
              </li>
              <li>
                <a href="#" className="text-green-100 hover:text-white text-sm transition-colors duration-200">
                  {translations.aboutUs}
                </a>
              </li>
              <li>
                <a href="#" className="text-green-100 hover:text-white text-sm transition-colors duration-200">
                  {translations.privacyPolicy}
                </a>
              </li>
              <li>
                <a href="#" className="text-green-100 hover:text-white text-sm transition-colors duration-200">
                  {translations.termsOfService}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{translations.contactUs}</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-green-300" />
                <span className="text-green-100 text-sm">+91 80 2234 5678</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-green-300" />
                <span className="text-green-100 text-sm">contact@apmcmarket.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-green-300 mt-0.5" />
                <span className="text-green-100 text-sm">
                  Agricultural Marketing Board,<br />
                  Bangalore, Karnataka 560001
                </span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{translations.followUs}</h3>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-green-800 hover:bg-green-700 rounded-lg flex items-center justify-center transition-colors duration-200"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-green-800 hover:bg-green-700 rounded-lg flex items-center justify-center transition-colors duration-200"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-green-800 hover:bg-green-700 rounded-lg flex items-center justify-center transition-colors duration-200"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-green-800 hover:bg-green-700 rounded-lg flex items-center justify-center transition-colors duration-200"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
            
            {/* Newsletter */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold mb-2">Newsletter</h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 bg-green-800 border border-green-700 rounded-l-lg text-sm focus:outline-none focus:border-green-500 placeholder-green-300"
                />
                <button className="px-4 py-2 bg-green-600 hover:bg-green-500 rounded-r-lg transition-colors duration-200">
                  <Mail className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-green-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-green-200 text-sm">
            © 2024 APMC Market. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="text-green-200 text-sm">Made with 💚 for farmers</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;