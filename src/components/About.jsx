export default function About() {
  return (
    <section id="about" className="bg-[#0d0f12] py-24 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Grid Layout: Text Left, Image Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT SIDE: Text Content */}
          <div>
            {/* Label */}
            <p className="text-[#c7cacc] font-semibold tracking-widest text-sm mb-6">
              ABOUT ME
            </p>

            {/* Headline */}
            <h2 className="text-4xl lg:text-5xl font-bold text-[#c7cacc] mb-6 leading-tight">
              Designer &{' '}
              <span className="text-[#c91b68]">Developer</span>
            </h2>

            {/* Orange Underline */}
            <div className="w-24 h-1 bg-[#c91b68] rounded mb-10"></div>

            {/* Bio Paragraph 1 */}
            <p className="text-lg text-[#9a9da0] mb-4 leading-relaxed">
             I'm Kiya, a UI/UX designer and frontend developer obsessed with building products that actually work. I don't believe in design for design's sake. Every pixel, every interaction, every line of code serves a purpose: making your product intuitive, impactful, and built to last.            </p>

            {/* Bio Paragraph 2 */}
            <p className="text-lg text-[#9a9da0] mb-4 leading-relaxed">
             I care deeply about understanding your users, their challenges, and your mission. I see every project as a partnership one where collaboration, clear communication, and a shared vision lead to solutions that matter. Whether I'm designing interfaces or writing code, my goal is the same: create products that solve real problems and drive real results.            </p>


          </div>

          {/* RIGHT SIDE: Image with Badges */}
          <div className="relative flex justify-center">
            
            {/* Image Container */}
            <div className="relative">
              <img
                src="/profile.jpg"
                alt="Kiya Zewdu"
                className="w-80 h-max object-cover rounded-lg shadow-none"
              />

              {/* Decorative Smiley Circle (Top Right) */}
              <div className="absolute -top-10 -right-6 w-20 h-20  rounded-full flex items-center justify-center bg-[#0d0f12]">
                <span className="text-6xl text-[#c91b68]">☺</span>
              </div>

              {/* Badge 1: Products Designed (Top Right) */}
{/* Top Left Tag */}
  <div className="absolute -top-2 -left-8 rotate-[-5deg]">
    <div className="relative border-2 border-[#c91b68] px-2 py-2 bg-[#0d0f12]">
      <span className="text-sm font-bold bg-gradient-to-r from-[#c91b68] to-[#c91b68] bg-clip-text text-transparent">
       🎯 4+ Projects
      </span>

      <span className="absolute -top-2 -left-2 w-3 h-3 bg-[#0d0f12] border-2 border-[#c91b68]"></span>
      <span className="absolute -top-2 -right-2 w-3 h-3 bg-[#0d0f12] border-2 border-[#c91b68]"></span>
      <span className="absolute -bottom-2 -left-2 w-3 h-3 bg-[#0d0f12] border-2 border-[#c91b68]"></span>
      <span className="absolute -bottom-2 -right-2 w-3 h-3 bg-[#0d0f12] border-2 border-[#c91b68]"></span>
    </div>
  </div>

  {/* Bottom Right Tag */}
  <div className="absolute -bottom-6 -right-12 rotate-[5deg]">
    <div className="relative border-2 border-[#c91b68] px-2 py-2 bg-[#0d0f12]">
      <span className="text-sm font-bold bg-gradient-to-r from-[#c91b68] to-[#c91b68] bg-clip-text text-transparent">
        ✨ 2+years Experiance
      </span>

      <span className="absolute -top-2 -left-2 w-3 h-3 bg-[#0d0f12] border-2 border-[#c91b68]"></span>
      <span className="absolute -top-2 -right-2 w-3 h-3 bg-[#0d0f12] border-2 border-[#c91b68]"></span>
      <span className="absolute -bottom-2 -left-2 w-3 h-3 bg-[#0d0f12] border-2 border-[#c91b68]"></span>
      <span className="absolute -bottom-2 -right-2 w-3 h-3 bg-[#0d0f12] border-2 border-[#c91b68]"></span>
    </div>
  </div>

            </div>
          </div>

        </div>

        {/* Skills Section */}
        <div className="mt-16 pt-12 border-t border-[#1e2126]">
          <div className="flex items-center gap-4 mb-10">
            <h3 className="text-3xl font-bold text-[#c7cacc]">My Skills</h3>
            <div className="flex-1 h-px bg-gradient-to-r from-[#c91b68] to-transparent"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Design Card */}
            <div className="group relative bg-[#0d0f12] border border-[#1e2126] rounded-2xl p-6 hover:shadow-md hover:border-[#809fff] transition-all duration-300">
              {/* Icon badge */}
              <div className="w-12 h-12 rounded-xl bg-[#1a1c20] flex items-center justify-center mb-5">
                <span className="text-2xl">🎨</span>
              </div>
              <h4 className="text-base font-semibold text-[#c7cacc] mb-1 tracking-wide uppercase">Design</h4>
              <div className="w-8 h-0.5 bg-[#c91b68] rounded mb-5"></div>
              <div className="flex flex-wrap gap-2">
                {["UI/UX Design", "Design Systems", "User Research", "Wireframing", "Prototyping", "Logo Design"].map((skill) => (
                  <span key={skill} className="text-sm text-[#c91b68] bg-[#1a1c20] border border-[#c91b68]/40 px-3 py-1 rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Development Card */}
            <div className="group relative bg-[#0d0f12] border border-[#1e2126] rounded-2xl p-6 hover:shadow-md hover:border-[#809fff] transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-[#1a1c20] flex items-center justify-center mb-5">
                <span className="text-2xl">💻</span>
              </div>
              <h4 className="text-base font-semibold text-[#c7cacc] mb-1 tracking-wide uppercase">Development</h4>
              <div className="w-8 h-0.5 bg-[#c91b68] rounded mb-5"></div>
              <div className="flex flex-wrap gap-2">
                {["React", "JavaScript", "Tailwind CSS", "Responsive Design", "Version Control", "HTML & CSS"].map((skill) => (
                  <span key={skill} className="text-sm text-[#c91b68] bg-[#1a1c20] border border-[#c91b68]/40 px-3 py-1 rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Tools Card */}
            <div className="group relative bg-[#0d0f12] border border-[#1e2126] rounded-2xl p-6 hover:shadow-md hover:border-[#809fff] transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-[#1a1c20] flex items-center justify-center mb-5">
                <span className="text-2xl">🛠️</span>
              </div>
              <h4 className="text-base font-semibold text-[#c7cacc] mb-1 tracking-wide uppercase">Tools</h4>
              <div className="w-8 h-0.5 bg-[#c91b68] rounded mb-5"></div>
              <div className="flex flex-wrap gap-2">
                {["Figma", "Git & GitHub", "Photoshop", "Illustrator", "VS Code"].map((skill) => (
                  <span key={skill} className="text-sm text-[#c91b68] bg-[#1a1c20] border border-[#c91b68]/40 px-3 py-1 rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}