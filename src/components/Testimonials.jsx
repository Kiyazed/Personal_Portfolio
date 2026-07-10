export default function Testimonials() {
      const testimonials = [
    {
      id: 1,
      quote: "Kiya designed and helped implement our monitoring platform and website redesign. What impressed me most was her commitment to understanding the workflow and users before diving into design. The result is a tool that genuinely works for our team and serves our mission better.",
      name: "Kirubel G/Hiwot",
      title: "Department Head at ALTA Computec PLC",
      rating: 5
    },


  ];
    return(
       <section id="testimonials" className="bg-[#0d0f12] py-24 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-[#c7cacc] font-semibold tracking-widest text-sm mb-4">
            TESTIMONIALS
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#c7cacc] mb-4 leading-tight">
            Words From{' '}
            <span className="text-[#c91b68]">Clients</span>
            {' '}Themselves
          </h2>
          <div className="w-24 h-1 bg-[#c91b68] rounded mx-auto mt-8"></div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-8 mt-16">
          
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-[#0d0f12] w-full rounded-lg p-8 border border-[#1e2126] hover:border-[#809fff] hover:shadow-none transition-all duration-300"
            >
              {/* Quote Mark */}
              <div className="text-6xl text-[#c91b68] opacity-20 mb-4">
                "
              </div>

              {/* Quote Text */}
              <p className="text-[#9a9da0] text-lg mb-8 leading-relaxed">
                {testimonial.quote}
              </p>

              {/* Star Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-2xl text-[#F5A623]">★</span>
                ))}
              </div>

              {/* Divider */}
              <div className="border-t border-[#1e2126] pt-6">
                {/* Client Name */}
                <h4 className="font-bold text-[#c7cacc] text-lg mb-1">
                  {testimonial.name}
                </h4>

                {/* Client Title */}
                <p className="text-[#9a9da0] text-sm">
                  {testimonial.title}
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
    );
}