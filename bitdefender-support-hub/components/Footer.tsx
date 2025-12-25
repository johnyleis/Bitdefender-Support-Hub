
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Shield, Mail, MapPin, Phone } from 'lucide-react';
import { SUPPORT_PHONE } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand & Mission */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-white">
            <Shield className="h-6 w-6 text-red-500" />
            <span className="font-bold text-lg">SecurityHub</span>
          </div>
          <p className="text-sm leading-relaxed">
            Your dedicated support partner for Bitdefender Total Security. We provide independent technical assistance for home and business users globally.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-red-500 transition-colors"><Facebook className="h-5 w-5" /></a>
            <a href="#" className="hover:text-red-500 transition-colors"><Twitter className="h-5 w-5" /></a>
            <a href="#" className="hover:text-red-500 transition-colors"><Instagram className="h-5 w-5" /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-6">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">Support Services</Link></li>
            <li><Link to="/blog" className="hover:text-white transition-colors">Latest News & Blogs</Link></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
          </ul>
        </div>

        {/* Support Services */}
        <div>
          <h4 className="text-white font-semibold mb-6">Support Coverage</h4>
          <ul className="space-y-3 text-sm">
            <li>Bitdefender Download</li>
            <li>My Account Login</li>
            <li>VPN Troubleshooting</li>
            <li>Windows 11 Setup</li>
            <li>Malware Removal</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white font-semibold mb-6">Get In Touch</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="h-5 w-5 text-red-500 flex-shrink-0" />
              <div>
                <p className="font-semibold text-white">Call 24/7 Assistance</p>
                <a href={`tel:${SUPPORT_PHONE}`} className="text-lg text-red-400 hover:text-red-300 transition-colors font-bold">
                  {SUPPORT_PHONE}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-red-500" />
              <span>support@securityhub-assist.com</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-red-500" />
              <span>123 Security Plaza, CA 94103, USA</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-slate-800 text-center text-xs opacity-60">
        <p>&copy; {new Date().getFullYear()} SecurityHub Assist. We are an independent technical support provider for Bitdefender Total Security products. All trademarks and brand names are property of their respective owners.</p>
      </div>
    </footer>
  );
};

export default Footer;
