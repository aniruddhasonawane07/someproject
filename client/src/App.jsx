import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Editor from './pages/Editor';

const GalleryPlaceholder = () => (
  <div className="p-10 text-center">
     <h2 className="text-3xl font-bold mb-8">Choose a Template</h2>
     <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <a href="/edit/1" className="block group">
           <div className="aspect-a4 bg-festive-red rounded-lg shadow-xl flex items-center justify-center text-white group-hover:scale-105 transition">
              <span className="font-bold text-2xl">Diwali Theme</span>
           </div>
        </a>
        <a href="/edit/2" className="block group">
           <div className="aspect-a4 bg-india-blue rounded-lg shadow-xl flex items-center justify-center text-white group-hover:scale-105 transition">
              <span className="font-bold text-2xl">College Fest</span>
           </div>
        </a>
        <a href="/edit/3" className="block group">
           <div className="aspect-a4 bg-white border-2 border-gray-200 rounded-lg shadow-xl flex items-center justify-center text-gray-800 group-hover:scale-105 transition">
              <span className="font-bold text-2xl">Simple Office</span>
           </div>
        </a>
     </div>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/create" element={<GalleryPlaceholder />} />
        <Route path="/edit/:templateId" element={<Editor />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;