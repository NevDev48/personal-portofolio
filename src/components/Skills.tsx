export function Skills() {
  const skills = [
    {
      name: "Laravel",
      icon: "🚀",
      color: "#A259FF"
    },
    {
      name: "React",
      icon: "⚛️",
      color: "#FF6B35"
    },
    {
      name: "Django",
      icon: "🐍",
      color: "#2ED9C3"
    },
    {
      name: "Python",
      icon: "🔥",
      color: "#FF4E9B"
    }
  ];

  return (
    <section className="py-20 px-4 bg-[#F5F5F5]">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-black text-black mb-4 transform rotate-1">
            MY SKILLS
          </h2>
          <div className="bg-[#2ED9C3] border-4 border-black p-4 transform -rotate-1 inline-block">
            <p className="text-xl font-black text-black">
              Tools I use to create magic ✨
            </p>
          </div>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className={`group cursor-pointer transform ${
                index % 3 === 0 ? 'rotate-1' : index % 3 === 1 ? '-rotate-1' : 'rotate-0'
              } hover:-translate-y-4 hover:rotate-3 transition-all duration-300`}
            >
              <div 
                className="border-4 border-black p-6 text-center shadow-[6px_6px_0px_0px_#000000] group-hover:shadow-[10px_10px_0px_0px_#000000] transition-all duration-300"
                style={{ backgroundColor: skill.color }}
              >
                {/* Skill icon */}
                <div className="text-4xl md:text-5xl mb-4">
                  {skill.icon}
                </div>
              </div>
              
              {/* Skill label */}
              <div className="bg-white border-4 border-black border-t-0 p-3 text-center">
                <p className="font-black text-black">
                  {skill.name}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Decorative elements */}
        <div className="flex justify-center items-center mt-16 space-x-8">
          <div className="w-12 h-12 bg-[#A259FF] border-4 border-black rotate-45"></div>
          <div className="w-16 h-16 bg-[#FF6B35] border-4 border-black rounded-full"></div>
          <div className="w-12 h-12 bg-[#2ED9C3] border-4 border-black -rotate-45"></div>
          <div className="w-14 h-14 bg-[#FF4E9B] border-4 border-black rotate-12"></div>
        </div>
      </div>
    </section>
  );
}