import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  return (
    <section className="py-20 px-4 bg-white relative overflow-hidden">
      {/* Geometric decorations */}
      <div className="absolute top-20 left-10 w-16 h-16 bg-[#FF4E9B] border-4 border-black rotate-45 hidden lg:block"></div>
      <div className="absolute top-40 right-20 w-20 h-20 bg-[#2ED9C3] border-4 border-black rounded-full hidden lg:block"></div>
      <div className="absolute bottom-32 left-32 w-24 h-24 bg-[#A259FF] border-4 border-black -rotate-12 hidden lg:block"></div>
      <div className="absolute bottom-20 right-16 w-18 h-18 bg-[#FF6B35] border-4 border-black rotate-12 hidden lg:block"></div>

      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-black text-black mb-4 transform -rotate-1">
            ABOUT ME
          </h2>
          <div className="bg-[#FF6B35] border-4 border-black p-4 transform rotate-1 inline-block">
            <p className="text-xl font-black text-white">
              Get to know the human behind the code 🚀
            </p>
          </div>
        </div>

        {/* About content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Photo */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="bg-[#A259FF] border-4 border-black p-6 transform rotate-2 shadow-[12px_12px_0px_0px_#000000]">
                <div className="aspect-square border-4 border-black overflow-hidden bg-white">
                  <ImageWithFallback
                    src="/assets/about.jpg"
                    alt="Yosia Nevriska Danuarta"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* Floating elements around photo */}
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-[#FF4E9B] border-4 border-black rounded-full"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-[#2ED9C3] border-4 border-black rotate-45"></div>
            </div>
          </div>

          {/* Text content */}
          <div className="order-1 lg:order-2 space-y-6">
            <div className="bg-white border-4 border-black p-6 transform -rotate-1 shadow-[8px_8px_0px_0px_#000000]">
              <p className="text-lg leading-relaxed text-black mb-4">
                Hello! I am Yosia Nevriska Danuarta, an Information Technology student with practical experience in frontend web development and mobile applications. Passionate about continuously improving my technical skills, I am committed to creating innovative solutions that are user-centric.
              </p>
              <p className="text-lg leading-relaxed text-black mb-4">
                I enjoy collaborating with others and believe that the best solutions come from diverse perspectives.
              </p>
            </div>

            <div className="bg-[#2ED9C3] border-4 border-black p-6 transform rotate-1 shadow-[8px_8px_0px_0px_#000000]">
              <h3 className="text-2xl font-black text-black mb-4">Fun Facts About Me:</h3>
              <ul className="space-y-2 text-black">
                <li className="flex items-center">
                  <span className="text-2xl mr-3">🎮</span>
                  <span>Playing games for fun (E-football)</span>
                </li>
                <li className="flex items-center">
                  <span className="text-2xl mr-3">⚽</span>
                  <span>Love watching football and racing</span>
                </li>
                <li className="flex items-center">
                  <span className="text-2xl mr-3">🎨</span>
                  <span>Collect vintage design posters</span>
                </li>
                <li className="flex items-center">
                  <span className="text-2xl mr-3">☕</span>
                  <span>Coffee connoisseur and latte art enthusiast</span>
                </li>
              </ul>
            </div>

            <div className="text-center lg:text-left">
              <a 
                href="https://www.linkedin.com/in/yosianevriska/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-[#FF4E9B] border-4 border-black px-8 py-4 text-xl font-black text-white transform hover:-translate-y-2 transition-transform shadow-[6px_6px_0px_0px_#000000] hover:shadow-[8px_8px_0px_0px_#000000] inline-block text-center no-underline"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}