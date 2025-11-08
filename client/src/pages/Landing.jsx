import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white font-sans">
       {/* Hero */}
       <header className="container mx-auto px-6 py-16 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-india-blue mb-6">
             Design Indian Event <br/>
             <span className="text-india-saffron">Pamphlets in Minutes.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
             Perfect for Colleges, Festivals, Shops, and Political Events. 
             Ready-to-print A4 formats with local language support.
          </p>
          <div className="flex gap-4 justify-center">
             <Link to="/create" className="bg-india-saffron text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:bg-orange-600 transition">
                Start Designing Free
             </Link>
             <button className="bg-white text-india-blue border-2 border-india-blue px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition">
                View Templates
             </button>
          </div>
       </header>

       {/* Features - Quick Grid */}
       <section className="container mx-auto px-6 py-16">
          <div className="grid md:grid-cols-3 gap-8 text-center">
             <div className="p-6 bg-white rounded-xl shadow-md border-t-4 border-india-green">
                <h3 className="text-xl font-bold mb-2">🇮🇳 India-Ready Templates</h3>
                <p>Diwali, Independence Day, Puja, and more pre-loaded themes.</p>
             </div>
             <div className="p-6 bg-white rounded-xl shadow-md border-t-4 border-india-blue">
                 <h3 className="text-xl font-bold mb-2">🖨️ A4 Print Perfect</h3>
                 <p>Downloads in exact A4 dimensions ready for your local Xerox shop.</p>
             </div>
             <div className="p-6 bg-white rounded-xl shadow-md border-t-4 border-india-saffron">
                 <h3 className="text-xl font-bold mb-2">🕉️ Local Fonts</h3>
                 <p>Type in English, Hindi, or Marathi easily.</p>
             </div>
          </div>
       </section>
    </div>
  );
};

export default Landing;