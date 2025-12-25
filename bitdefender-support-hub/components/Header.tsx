
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, Menu, X, Phone } from 'lucide-react';
import { SUPPORT_PHONE } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Blog', path: '/blog' },
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-red-600" />
            <span className="font-bold text-xl text-slate-800 tracking-tight">SecurityHub</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-red-600 ${
                  location.pathname === link.path ? 'text-red-600' : 'text-gray-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <a
              href={`tel:${SUPPORT_PHONE}`}
              className="bg-red-600 text-white px-5 py-2 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-red-700 transition-all shadow-md"
            >
              <Phone className="h-4 w-4" />
              {SUPPORT_PHONE}
            </a>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-red-600 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-4 shadow-xl">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block text-base font-medium text-gray-700 hover:text-red-600 px-2"
            >
              {link.name}
            </Link>
          ))}
          <a
            href={`tel:${SUPPORT_PHONE}`}
            className="block bg-red-600 text-white px-4 py-3 rounded-lg text-center font-semibold"
          >
            Call Support: {SUPPORT_PHONE}
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
