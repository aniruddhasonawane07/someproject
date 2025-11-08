import React, { useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Download, Image as ImageIcon, Type, Palette, Layers, Move } from 'lucide-react';

const Editor = () => {
  const { templateId } = useParams();
  const pamphletRef = useRef(null);

  // --- 1. Initial State ---
  const [details, setDetails] = useState({
    title: 'EVENT TITLE HERE',
    subtitle: 'Add a catchy subtitle',
    date: 'Date & Time',
    venue: 'Venue Location',
    description: 'Enter your event details here...',
    contact: 'Contact Info',
  });

  const [styles, setStyles] = useState({
    bgColor: '#ffffff',
    textColor: '#000000',
    font: 'font-sans',
    accentColor: '#FF9933',
    opacity: 100,
  });

  const [images, setImages] = useState({
    mainPhoto: null,
    customBackground: null,
  });

  const [offsets, setOffsets] = useState({
    titleY: 0,
    mainContentY: 0,
  });

  // --- 2. Handlers ---
  const handleInputChange = (e) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImages({ ...images, [type]: reader.result });
      reader.readAsDataURL(file);
    }
  };

  const downloadPDF = async () => {
    if (!pamphletRef.current) return;
    try {
      const canvas = await html2canvas(pamphletRef.current, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      pdf.addImage(imgData, 'PNG', 0, 0, 210, 297);
      pdf.save('my-pamphlet.pdf');
    } catch (err) {
      alert("Failed to generate PDF.");
    }
  };

  // --- 3. Preview Component ---
  const A4Preview = () => (
    <div
      ref={pamphletRef}
      id="a4-pamphlet"
      className={`w-[595px] h-[842px] shadow-2xl mx-auto flex flex-col relative overflow-hidden ${styles.font}`}
      style={{
        backgroundImage: images.customBackground ? `url(${images.customBackground})` : 'none',
        backgroundColor: styles.bgColor,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: styles.textColor
      }}
    >
       {images.customBackground && (
         <div className="absolute inset-0 bg-black pointer-events-none" style={{opacity: (100 - styles.opacity) / 100 * 0.5 }}></div>
       )}

       <div className="relative z-10 p-8 h-full flex flex-col">
          <div className="text-center transition-all duration-200" style={{ marginTop: `${offsets.titleY}px` }}>
              <h1 className="text-5xl font-bold uppercase tracking-wide leading-tight" style={{color: images.customBackground ? styles.textColor : styles.accentColor}}>
                {details.title}
              </h1>
              <h2 className="text-2xl mt-2 opacity-90">{details.subtitle}</h2>
          </div>

          <div className="flex-grow transition-all duration-200" style={{ marginTop: `${offsets.mainContentY}px` }}>
             {images.mainPhoto && (
               <div className="my-6 mx-auto w-3/4 h-64 flex items-center justify-center border-4 rounded-lg overflow-hidden" style={{borderColor: styles.accentColor}}>
                  <img src={images.mainPhoto} alt="Main" className="w-full h-full object-cover" />
               </div>
             )}

             <div className={`p-6 rounded-xl backdrop-blur-sm border border-white/10 ${!images.customBackground ? 'bg-white/10' : ''}`}>
               <div className="grid grid-cols-2 gap-6 text-lg">
                  <div><p className="font-bold">{details.date}</p></div>
                  <div className="text-right"><p className="font-bold">{details.venue}</p></div>
               </div>
               <div className="mt-8 text-center">
                  <p className="text-xl leading-relaxed font-indic whitespace-pre-wrap">{details.description}</p>
               </div>
             </div>
          </div>

          <div className="mt-auto pt-4 text-center">
              <p className="text-xl font-semibold">{details.contact}</p>
          </div>
       </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* --- SIDEBAR --- */}
      <div className="w-1/3 bg-white h-screen overflow-y-auto border-r shadow-lg p-6">
        <div className="mb-6 flex justify-between items-center">
           <h2 className="text-2xl font-bold text-india-blue">Editor</h2>
           <button onClick={downloadPDF} className="bg-india-green text-white px-4 py-2 rounded flex gap-2 hover:bg-green-700">
             <Download size={18}/> Save PDF
           </button>
        </div>

        {/* Custom Template */}
        <div className="mb-8 p-4 bg-orange-50 border border-orange-200 rounded-lg">
           <h3 className="font-bold text-india-saffron flex items-center gap-2 mb-3"><Layers size={18}/> Your Template</h3>
           <label className="block text-sm font-semibold mb-1">Upload Full Background</label>
           <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'customBackground')}
                  className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-orange-100 file:text-orange-700 hover:file:bg-orange-200"/>
        </div>

        {/* Text Inputs */}
        <div className="space-y-3 mb-8">
          <h3 className="font-bold flex items-center gap-2"><Type size={18}/> Edit Text</h3>
          <input name="title" value={details.title} onChange={handleInputChange} placeholder="Title" className="w-full p-2 border rounded" />
          <input name="subtitle" value={details.subtitle} onChange={handleInputChange} placeholder="Subtitle" className="w-full p-2 border rounded" />
          <textarea name="description" value={details.description} onChange={handleInputChange} placeholder="Description" className="w-full p-2 border rounded h-24" />
          <div className="grid grid-cols-2 gap-2">
             <input name="date" value={details.date} onChange={handleInputChange} placeholder="Date/Time" className="p-2 border rounded" />
             <input name="venue" value={details.venue} onChange={handleInputChange} placeholder="Venue" className="p-2 border rounded" />
          </div>
          <input name="contact" value={details.contact} onChange={handleInputChange} placeholder="Contact Info" className="w-full p-2 border rounded" />
        </div>

        {/* Positioning */}
        <div className="mb-8 p-4 bg-gray-50 rounded-lg">
           <h3 className="font-bold flex items-center gap-2 mb-3"><Move size={18}/> Move Text</h3>
           <div className="mb-2">
             <label className="text-sm">Title Position</label>
             <input type="range" min="0" max="400" value={offsets.titleY} onChange={(e) => setOffsets({...offsets, titleY: e.target.value})} className="w-full"/>
           </div>
           <div>
             <label className="text-sm">Main Content Position</label>
             <input type="range" min="0" max="400" value={offsets.mainContentY} onChange={(e) => setOffsets({...offsets, mainContentY: e.target.value})} className="w-full"/>
           </div>
        </div>

        {/* Visuals */}
        <div className="space-y-4 mb-8">
           <h3 className="font-bold flex items-center gap-2"><Palette size={18}/> Colors & Photos</h3>
           <div>
              <label className="block text-sm mb-1">Insert Extra Photo</label>
              <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'mainPhoto')} className="text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-blue-50 file:text-blue-700"/>
           </div>
           <div className="grid grid-cols-2 gap-4">
             <div><label className="text-sm">Text Color</label><input type="color" value={styles.textColor} onChange={(e) => setStyles({...styles, textColor: e.target.value})} className="w-full h-10"/></div>
             {!images.customBackground && (
                <div><label className="text-sm">Background</label><input type="color" value={styles.bgColor} onChange={(e) => setStyles({...styles, bgColor: e.target.value})} className="w-full h-10"/></div>
             )}
           </div>
        </div>
      </div>

      {/* --- PREVIEW AREA --- */}
      <div className="w-2/3 bg-gray-800 h-screen overflow-y-auto p-10 flex justify-center">
         <div className="scale-[0.85] origin-top">
            <A4Preview />
         </div>
      </div>
    </div>
  );
};

export default Editor;