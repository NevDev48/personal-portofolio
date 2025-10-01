import { ImageWithFallback } from './figma/ImageWithFallback';
import sepatuStoreImg from '../assets/sepatustore.png';
import victoryImg from '../assets/victory.png';

export function Projects() {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Shoes Platform",
      description: "Modern shopping experience with Laravel & Filament",
      image: sepatuStoreImg,
      color: "#A259FF"
    },
    {
      id: 2,
      title: "Company Profile Website",
      description: "CV and portfolio showcase Victory Production",
      image: victoryImg,
      color: "#FF6B35"
    },
    {
      id: 3,
      title: "Model Analytics Dashboard",
      description: "Data visualization with interactive charts Coffe Bean",
      image: "https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1aSUyMHV4JTIwZGVzaWduJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc1ODUzOTE0OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "#2ED9C3"
    }
  ];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-black text-black mb-4 transform -rotate-1">
            MY PROJECTS
          </h2>
          <div className="bg-[#FF4E9B] border-4 border-black p-4 transform rotate-1 inline-block">
            <p className="text-xl font-black text-white">
              Some things I've built
            </p>
          </div>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`group cursor-pointer transform ${
                index % 2 === 0 ? 'rotate-1' : '-rotate-1'
              } hover:-translate-y-4 transition-all duration-300`}
            >
              <div 
                className="border-4 border-black shadow-[8px_8px_0px_0px_#000000] group-hover:shadow-[12px_12px_0px_0px_#000000] transition-all duration-300"
                style={{ backgroundColor: project.color }}
              >
                {/* Project image */}
                <div className="aspect-video border-b-4 border-black overflow-hidden">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Project info */}
                <div className="p-6">
                  <h3 className="text-2xl font-black text-white mb-3 leading-tight">
                    {project.title}
                  </h3>
                  <p className="text-white opacity-90 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View more button */}
        <div className="text-center mt-16">
          <button className="bg-black border-4 border-black px-8 py-4 text-xl font-black text-white transform hover:-translate-y-2 transition-transform shadow-[6px_6px_0px_0px_#A259FF] hover:shadow-[8px_8px_0px_0px_#A259FF]">
            VIEW ALL PROJECTS
          </button>
        </div>
      </div>
    </section>
  );
}