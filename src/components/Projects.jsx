export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Crafted by Her",
      category: "E-commerce · Branding",
      image: "/Mockup 2.png",
    },
    {
      id: 2,
      title: "Monitoring Tool",
      category: "Dashboard · UX Design",
      image: "/Mockup 21.jpg",
    },
    {
      id: 3,
      title: "ALTA Computect Website Redesign",
      category: "UI Redesign · Visual Design",
      image: "/Mockup 16.jpg",
    },
    {
      id: 4,
      title: "Electronice Invoice Management System",
      category: "Web & Dashboard Design · EIMS",
      image: "/Mockup 14.png",
    },
    {
      id: 5,
      title: "JIJI E-commerce Landing Page",
      category: "Redesign · Shopping",
      image: "/Mockup 29.png",
    },
    {
      id: 6,
      title: "BDU Service",
      category: "Service Design · Education",
      image: "/Mockup 3.png",
    },
  ];

  return (
    <section id="work" className="bg-[#0d0f12] py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-16 gap-4">
          <div>
            <p className="text-[#c91b68] font-semibold tracking-widest text-sm mb-3">
              SELECTED WORK
            </p>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#c7cacc] leading-tight">
              Projects{" "}
             
            </h2>
          </div>
          <p className="text-[#5a5d60] text-sm max-w-xs text-right hidden sm:block">
            A collection of UI/UX and frontend projects crafted with care.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-xl bg-[#13161a] border border-[#1e2126] hover:border-[#809fff]/50 transition-all duration-300 cursor-pointer"
            >
              {/* Image */}
              <div className="overflow-hidden h-56">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f12]/90 via-[#0d0f12]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Card Footer */}
              <div className="p-5">
                <span className="text-xs text-[#c91b68] font-medium tracking-wide uppercase">
                  {project.category}
                </span>
                <h3 className="mt-1 text-[#c7cacc] text-lg font-semibold group-hover:text-[#809fff] transition-colors duration-200">
                  {project.id < 10 ? `0${project.id}` : project.id}. {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div className="flex justify-end mt-12">
          <div className="text-[#c91b68] text-center text-sm">
            <span className="text-2xl block mb-1">☺</span>
            More coming soon...
          </div>
        </div>

      </div>
    </section>
  );
}