
import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight, Zap, Headphones, Clock, CheckCircle2 } from 'lucide-react';
import { SUPPORT_PHONE, SERVICES } from '../constants';
import IconRenderer from '../components/IconRenderer';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-red-900 text-white py-20 lg:py-32 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-red-600/10 blur-[100px] rounded-full -mr-20 -mt-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-red-600/20 text-red-400 px-4 py-1.5 rounded-full text-sm font-semibold border border-red-500/30">
                <ShieldCheck className="h-4 w-4" />
                Trusted Security Support
              </div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Expert Assistance for <span className="text-red-500">Bitdefender Total Security</span>
              </h1>
              <p className="text-lg text-slate-300 max-w-lg leading-relaxed">
                Struggling with installation, login, or VPN issues? Our dedicated team provides 24/7 professional support to keep your digital life protected.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href={`tel:${SUPPORT_PHONE}`}
                  className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl text-lg font-bold flex items-center justify-center gap-3 transition-all shadow-lg shadow-red-900/20 group"
                >
                  <Zap className="h-5 w-5 fill-current" />
                  Call Now: {SUPPORT_PHONE}
                </a>
                <Link
                  to="/services"
                  className="bg-slate-700/50 hover:bg-slate-700 text-white px-8 py-4 rounded-xl text-lg font-bold flex items-center justify-center gap-2 transition-all border border-slate-600"
                >
                  View Services
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
              <div className="flex items-center gap-6 pt-6 opacity-70">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-red-500" />
                  <span className="text-sm">Instant Help</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-red-500" />
                  <span className="text-sm">24/7 Active</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-red-500" />
                  <span className="text-sm">Global Support</span>
                </div>
              </div>
            </div>
            <div className="hidden lg:block relative">
              <div className="bg-slate-800/80 p-8 rounded-3xl border border-slate-700 shadow-2xl backdrop-blur-sm relative">
                <img 
                   src="https://images.unsplash.com/photo-1522071823995-f269a9b6c429?auto=format&fit=crop&w=800&q=80" 
                   alt="Security support team discussing solutions" 
                   className="rounded-2xl shadow-inner brightness-90 grayscale-[20%] w-full h-[400px] object-cover"
                />
                <div className="absolute -bottom-6 -left-6 bg-red-600 p-6 rounded-2xl shadow-xl flex items-center gap-4">
                  <Headphones className="h-10 w-10 text-white" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-red-100 font-bold">Priority Hotline</p>
                    <p className="text-xl font-bold">{SUPPORT_PHONE}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">How We Assist You</h2>
            <p className="text-gray-600 text-lg">
              Our experts specialize in resolving common hurdles with <strong>Bitdefender Total Security</strong> so you don't have to worry about your online safety.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.slice(0, 3).map((service) => (
              <div key={service.id} className="group p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:border-red-200 hover:shadow-xl hover:shadow-red-500/5 transition-all">
                <div className="h-14 w-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-red-600 mb-6 group-hover:scale-110 transition-transform">
                  <IconRenderer name={service.icon} className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                <Link to="/services" className="text-red-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                  Learn More <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support Banner */}
      <section className="py-16 bg-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Need Immediate Troubleshooting?</h2>
            <p className="text-red-100 text-lg">Speak directly with a Bitdefender security expert right now.</p>
          </div>
          <a
            href={`tel:${SUPPORT_PHONE}`}
            className="whitespace-nowrap bg-white text-red-600 px-10 py-5 rounded-2xl text-2xl font-black flex items-center gap-4 hover:scale-105 transition-transform shadow-2xl"
          >
            <Clock className="h-6 w-6" />
            {SUPPORT_PHONE}
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
