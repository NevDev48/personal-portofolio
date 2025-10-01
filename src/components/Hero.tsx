import React from "react";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-white relative overflow-hidden px-4">
      {/* Geometric decorations */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-[#A259FF] border-4 border-black rotate-12 hidden md:block"></div>
      <div className="absolute top-40 right-20 w-16 h-16 bg-[#FF6B35] border-4 border-black rounded-full hidden md:block"></div>
      <div className="absolute bottom-32 left-20 w-24 h-24 bg-[#2ED9C3] border-4 border-black transform -rotate-12 hidden md:block"></div>
      <div className="absolute bottom-20 right-32 w-20 h-20 bg-[#FF4E9B] border-4 border-black rotate-45 hidden md:block"></div>
      
      <div className="text-center z-10 max-w-4xl">
        {/* Main heading */}
        <h1 className="text-6xl md:text-8xl font-black text-black leading-none mb-4 transform -rotate-1">
          Yosia Nevriska
        </h1>
        <h1 className="text-6xl md:text-8xl font-black text-black leading-none mb-8 transform rotate-1">
          Danuarta
        </h1>
        
        {/* Subtitle */}
        <div className="bg-[#A259FF] border-4 border-black p-4 mb-8 transform rotate-1 inline-block">
          <h2 className="text-2xl md:text-3xl font-black text-white">
            Frontend Developer & Data Scientist
          </h2>
        </div>
        
        {/* Description */}
        <div className="bg-white border-4 border-black p-6 mb-12 transform -rotate-1 max-w-2xl mx-auto shadow-[8px_8px_0px_0px_#000000]">
          <p className="text-lg md:text-xl text-black leading-relaxed">
            I create beautifully simple websites and designs, and I love what I do.
            Just simple like that!
          </p>
        </div>
        
        {/* Buttons */}
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <a 
            href="https://github.com/NevDev48" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-[#FF6B35] border-4 border-black px-8 py-4 text-xl font-black text-white transform hover:-translate-y-2 transition-transform shadow-[6px_6px_0px_0px_#000000] hover:shadow-[8px_8px_0px_0px_#000000] inline-block text-center no-underline"
          >
            VIEW MY WORK
          </a>
          <a 
            href="https://wa.me/6289617338298" 
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#2ED9C3] border-4 border-black px-8 py-4 text-xl font-black text-black rotate-1 hover:-translate-y-2 transition-transform shadow-[6px_6px_0px_0px_#000000] hover:shadow-[8px_8px_0px_0px_#000000] inline-block text-center no-underline cursor-pointer z-20 relative"
            style={{ textDecoration: 'none' }}
          >
            LET'S TALK
          </a>
          <a 
            href="/assets/cv_yosia.docx" 
            download="CV_Yosia_Nevriska_Danuarta.docx"
            className="bg-[#FF4E9B] border-4 border-black px-8 py-4 text-xl font-black text-white -rotate-1 hover:-translate-y-2 transition-transform shadow-[6px_6px_0px_0px_#000000] hover:shadow-[8px_8px_0px_0px_#000000] inline-block text-center no-underline cursor-pointer z-20 relative"
            style={{ textDecoration: 'none' }}
          >
            DOWNLOAD CV
          </a>
        </div>
      </div>
    </section>
  );
}