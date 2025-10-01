export function Footer() {
  return (
    <footer className="py-4 px-4 bg-black text-white relative overflow-hidden">
      {/* Geometric decorations */}
      <div className="absolute top-4 left-8 w-8 h-8 bg-[#A259FF] border-2 border-white rotate-45 hidden md:block"></div>
      <div className="absolute top-3 right-12 w-6 h-6 bg-[#FF6B35] border-2 border-white rounded-full hidden md:block"></div>
      <div className="absolute bottom-4 left-16 w-10 h-10 bg-[#2ED9C3] border-2 border-white -rotate-12 hidden md:block"></div>
      <div className="absolute bottom-3 right-8 w-6 h-6 bg-[#FF4E9B] border-2 border-white rotate-12 hidden md:block"></div>

      <div className="max-w-4xl mx-auto">
        {/* Copyright section */}
        <div className="text-center">
          <div className="bg-white border-4 border-white p-4 inline-block transform -rotate-1 shadow-[6px_6px_0px_0px_#A259FF] mb-4">
            <p className="text-black font-black">
              © 2025 YOSIA NEVRISKA DANUARTA. ALL RIGHTS RESERVED.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}