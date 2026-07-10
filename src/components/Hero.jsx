export default function Hero() {
  return (
    <section className="min-h-screen bg-[#0d0f12] flex flex-col justify-center items-center px-6 py-20 mt-10">
      {/* Container */}
      <div className="max-w-6xl w-full mx-auto">
        
        {/* Grid Layout: Text Left, Image Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT SIDE: Text */}
          <div>
            {/* Headline */}
            <h1 className="text-5xl lg:text-6xl font-bold text-[#c7cacc] leading-tight mb-8">
              Designing Products That{' '}
              <span className="text-[#c91b68] text-6xl">Solve</span>
              {' '}Real Problems
            </h1>

            {/* Description */}
            <p className="text-lg text-[#9a9da0] leading-relaxed mb-10 max-w-lg text-left">
              Selam, I'm Kiya Zewdu. I design and code digital products for social impact, focused on usability, solving real problems, and creating meaningful change.
            </p>

            {/* CTA Buttons */}
            <div className="flex items-center gap-6">
              <button className="px-8 py-3 bg-[#c91b68] text-[#c7cacc] font-medium rounded-lg hover:bg-secondary transition-colors flex items-center gap-2">
                Explore My Work
                <span>→</span>
              </button>
            </div>
          </div>

          {/* RIGHT SIDE: Image with Decorative Elements */}
          <div className="relative flex justify-center">

            {/* Image Container */}
            <div className="relative">
              <img
                src="/profile.jpg"
                alt="Kiya Zewdu"
                className="w-80 h-96 object-cover rounded-lg border-2 border-[#2a2d32] shadow-none"
              />

 {/* Top Left Tag */}
  <div className="absolute -top-6 -left-16 rotate-[-5deg]">
    <div className="relative border-2 border-[#c91b68] px-2 py-2 bg-[#0d0f12]">
      <span className="text-sm font-bold bg-gradient-to-r from-[#c91b68] to-[#c91b68] bg-clip-text text-transparent">
       ✒️ Solving Problems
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
        🎨 Creating Impact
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
      </div>
    </section>
  );
}