const caseStudies = [
  {
    id: 1,
    title: "Crafted by Her",
    image: "/Crafted_by.png",
    figmaUrl: "https://www.figma.com/proto/ZrCYaywfEd4FlYcXgy6MO8/Crafted-by-Her?node-id=1282-9348&t=jS38BPxeBrWHJlkG-1&scaling=scale-down&content-scaling=fixed&page-id=1281%3A2413&starting-point-node-id=1282%3A9348&show-proto-sidebar=1",
  },
  {
    id: 2,
    title: "Monitoring Tool",
    image: "/Mockup 21.jpg",
    figmaUrl: "https://www.figma.com/proto/cNE8SRYRi9LfIR2RDsYva1/EOTC-DICAC?node-id=21-26&t=1scKwYWKLJ4gisLI-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=21%3A26",
  },
  {
    id: 3,
    title: "BDU Student Service",
    image: "/Mockup 3.png",
    figmaUrl: "https://www.figma.com/proto/4bqX3sgv2caJii8sKLbeKl/Bdu-service?node-id=15-2057&p=f&t=J5TFzpfs0thZlKrN-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=46%3A3423&show-proto-sidebar=1",
  },
];

export default function Casestudy() {
  return (
    <section id="case" className="py-24 px-6 bg-[#0d0f12]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#c7cacc] font-semibold tracking-widest text-sm mb-4">
            CASE STUDIES
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#c7cacc] mb-4 leading-tight">
            The problems I've solved,{" "}
            <span className="text-[#c91b68]">the solutions</span>{" "}
            I've created
          </h2>
          <div className="w-24 h-1 bg-[#c91b68] rounded mx-auto mt-8"></div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {caseStudies.map((study) => (
            <div
              key={study.id}
              className="border-2 border-[#1e2126] rounded-xl hover:shadow-md hover:border-[#809fff] overflow-hidden group"
            >
              {/* Cover image */}
              <div className="overflow-hidden bg-[#13161a]">
                <img
                  src={study.image}
                  alt={study.title}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Card footer */}
              <div className="flex items-center justify-between px-5 py-4">
                <h3 className="text-[#c7cacc] text-lg font-semibold">
                  {study.title}
                </h3>
                <a
                  href={study.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-[#0d0f12] text-[#c7cacc] text-sm font-medium px-4 py-2 hover:bg-[#809fff] transition-colors duration-200"
                >
                  {/* Figma icon */}
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 38 57"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" fill="white"/>
                    <path d="M9.5 57A9.5 9.5 0 0 0 19 47.5V38H9.5A9.5 9.5 0 0 0 9.5 57Z" fill="white"/>
                    <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="white"/>
                    <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="white"/>
                    <path d="M19 0V19H28.5A9.5 9.5 0 0 0 19 0Z" fill="white"/>
                  </svg>
                  View Prototype
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}