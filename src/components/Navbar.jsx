import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-[#0d0f12] border-b border-[#1e2126] z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="relative inline-block">
          <div className="absolute top-2 left-2 w-full h-full border-2 border-[#809fff]"></div>
          <div className="relative border-2 border-[#809fff] px-4 py-1 bg-[#0d0f12]">
            <h1 className="text-2xl font-bold text-[#809fff]">KIYA</h1>
          </div>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-12">
          <a href="/case-studies" className="text-[#9a9da0] font-medium hover:text-[#809fff] transition-colors">
            Case Studies
          </a>
          <a href="/#about" className="text-[#9a9da0] font-medium hover:text-[#809fff] transition-colors">
            About
          </a>
          <a href="/#testimonials" className="text-[#9a9da0] font-medium hover:text-[#809fff] transition-colors">
            Testimonials
          </a>
        </div>

        {/* CTA Button */}
        <Link
          to="/contact"
          className="px-6 py-2 bg-[#c91b68] text-[#c7cacc] font-medium rounded-full hover:bg-[#a01554] transition-colors"
        >
          Get in Touch
        </Link>
      </div>
    </nav>
  );
}