
import React from 'react';
import { SERVICES, SUPPORT_PHONE } from '../constants';
import IconRenderer from '../components/IconRenderer';
import { Phone, CheckCircle } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Our Support Services</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive assistance for all your <strong>Bitdefender Total Security</strong> needs. From installation to advanced troubleshooting.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {SERVICES.map((service) => (
            <div key={service.id} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm flex flex-col md:flex-row gap-6 transition-all hover:shadow-md">
              <div className="h-16 w-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                <IconRenderer name={service.icon} className="h-8 w-8" />
              </div>
              <div className="flex-grow">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-slate-900">{service.title}</h3>
                  <a href={`tel:${SUPPORT_PHONE}`} className="inline-flex items-center text-red-600 font-bold gap-1 mt-2 md:mt-0 text-sm bg-red-50 px-3 py-1 rounded-full">
                    <Phone className="h-3 w-3" />
                    {SUPPORT_PHONE}
                  </a>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
                   <div className="flex items-center gap-2 text-sm text-gray-500">
                     <CheckCircle className="h-4 w-4 text-green-500" /> Remote Diagnostics
                   </div>
                   <div className="flex items-center gap-2 text-sm text-gray-500">
                     <CheckCircle className="h-4 w-4 text-green-500" /> Instant Response
                   </div>
                   <div className="flex items-center gap-2 text-sm text-gray-500">
                     <CheckCircle className="h-4 w-4 text-green-500" /> Step-by-Step Guidance
                   </div>
                   <div className="flex items-center gap-2 text-sm text-gray-500">
                     <CheckCircle className="h-4 w-4 text-green-500" /> Expert Technicians
                   </div>
                </div>
                <a
                  href={`tel:${SUPPORT_PHONE}`}
                  className="inline-block bg-slate-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-slate-800 transition-colors"
                >
                  Get Assistance Now
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section Style Helper */}
        <div className="mt-24 bg-red-600 rounded-[3rem] p-12 text-center text-white overflow-hidden relative">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
           <h2 className="text-3xl font-bold mb-6 relative">Still Encountering Issues?</h2>
           <p className="text-xl mb-10 max-w-xl mx-auto relative opacity-90">Don't risk your data security. Call our expert team for manual Bitdefender configuration and optimization.</p>
           <a href={`tel:${SUPPORT_PHONE}`} className="relative inline-flex items-center gap-4 bg-white text-red-600 px-10 py-5 rounded-2xl text-2xl font-black shadow-2xl hover:scale-105 transition-transform">
              <Phone className="h-7 w-7" />
              {SUPPORT_PHONE}
           </a>
        </div>
      </div>
    </div>
  );
};

export default Services;
