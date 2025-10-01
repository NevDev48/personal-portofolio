export function Contact() {
  return (
    <section className="py-20 px-4 bg-[#F5F5F5] relative overflow-hidden">
      {/* Geometric decorations */}
      <div className="absolute top-20 left-20 w-20 h-20 bg-[#A259FF] border-4 border-black rotate-12 hidden lg:block"></div>
      <div className="absolute top-32 right-32 w-16 h-16 bg-[#FF6B35] border-4 border-black rounded-full hidden lg:block"></div>
      <div className="absolute bottom-40 left-16 w-24 h-24 bg-[#2ED9C3] border-4 border-black -rotate-45 hidden lg:block"></div>
      <div className="absolute bottom-20 right-20 w-18 h-18 bg-[#FF4E9B] border-4 border-black rotate-45 hidden lg:block"></div>

      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-black text-black mb-6 transform rotate-1">
            LET'S WORK
          </h2>
          <h2 className="text-5xl md:text-7xl font-black text-black mb-8 transform -rotate-1">
            TOGETHER
          </h2>
          <div className="bg-[#A259FF] border-4 border-black p-4 transform rotate-1 inline-block">
            <p className="text-xl font-black text-white">
              Ready to create something awesome? 🚀
            </p>
          </div>
        </div>

        {/* Contact form */}
        <div className="bg-white border-4 border-black p-8 transform -rotate-1 shadow-[12px_12px_0px_0px_#000000]">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name field */}
              <div>
                <label className="block font-black text-black mb-3">
                  YOUR NAME *
                </label>
                <input
                  type="text"
                  className="w-full border-4 border-black p-4 bg-[#F8F8F8] focus:bg-[#2ED9C3] focus:outline-none transition-colors"
                  placeholder="John Doe"
                />
              </div>

              {/* Email field */}
              <div>
                <label className="block font-black text-black mb-3">
                  YOUR EMAIL *
                </label>
                <input
                  type="email"
                  className="w-full border-4 border-black p-4 bg-[#F8F8F8] focus:bg-[#FF6B35] focus:outline-none transition-colors"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            {/* Subject field */}
            <div>
              <label className="block font-black text-black mb-3">
                SUBJECT *
              </label>
              <input
                type="text"
                className="w-full border-4 border-black p-4 bg-[#F8F8F8] focus:bg-[#FF4E9B] focus:outline-none transition-colors"
                placeholder="Let's build something amazing!"
              />
            </div>

            {/* Message field */}
            <div>
              <label className="block font-black text-black mb-3">
                YOUR MESSAGE *
              </label>
              <textarea
                rows={6}
                className="w-full border-4 border-black p-4 bg-[#F8F8F8] focus:bg-[#A259FF] focus:outline-none transition-colors resize-none"
                placeholder="Tell me about your project ideas, goals, and how we can work together..."
              ></textarea>
            </div>

            {/* Submit button */}
            <div className="text-center">
              <button
                type="submit"
                className="bg-black border-4 border-black px-12 py-4 text-2xl font-black text-white transform hover:-translate-y-2 transition-transform shadow-[8px_8px_0px_0px_#A259FF] hover:shadow-[12px_12px_0px_0px_#A259FF]"
              >
                SEND MESSAGE 🚀
              </button>
            </div>
          </form>
        </div>

        {/* Contact info */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#FF6B35] border-4 border-black p-6 text-center transform rotate-1 shadow-[6px_6px_0px_0px_#000000]">
            <div className="text-3xl mb-3">📧</div>
            <p className="font-black text-white">EMAIL</p>
            <p className="text-white">nevriskayosia@gmail.com</p>
          </div>

          <div className="bg-[#2ED9C3] border-4 border-black p-6 text-center transform -rotate-1 shadow-[6px_6px_0px_0px_#000000]">
            <div className="text-3xl mb-3">💬</div>
            <p className="font-black text-black">DISCORD</p>
            <p className="text-black">@yosia4471</p>
          </div>

          <div className="bg-[#FF4E9B] border-4 border-black p-6 text-center transform rotate-1 shadow-[6px_6px_0px_0px_#000000]">
            <div className="text-3xl mb-3">📸</div>
            <p className="font-black text-white">INSTAGRAM</p>
            <p className="text-white">@yosia.nvrska</p>
          </div>
        </div>
      </div>
    </section>
  );
}