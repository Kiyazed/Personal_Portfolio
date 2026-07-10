import { AiOutlineMail } from "react-icons/ai";
import { IoColorFill, IoLocationOutline } from "react-icons/io5";
import { FaLinkedin } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaSquareBehance } from "react-icons/fa6";


export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#11120D] text-[#c7cacc] py-16 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand Section */}
          <div>
           <div className="relative inline-block mb-6">
            <div className="absolute top-2 left-2 w-full h-full border-2 border-[#809fff]"></div>

             <div className="relative border-2 border-[#809fff] px-4 py-1 bg-[#13161a]">
              <h1 className="text-2xl font-bold text-[#809fff]">
                 KIYA
              </h1>
             </div>
           </div>
            <p className="text-[#9a9da0] text-medium">
              Designer & Frontend Developer
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <a 
                  href="/#work" 
                  className="text-[#9a9da0] hover:text-[#809fff] transition-colors"
                >
                  Projects
                </a>
              </li>
              <li>
                <a 
                  href="/#about" 
                  className="text-[#9a9da0] hover:text-[#809fff] transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a 
                  href="/#testimonials" 
                  className="text-[#9a9da0] hover:text-[#809fff] transition-colors"
                >
                  Testimonials
                </a>
              </li>
            </ul>
          </div>


          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Get in Touch</h4>
            <p className="text-[#9a9da0] text-medium mb-2 flex items-center gap-2 ">
             <span><AiOutlineMail size={24} className=" text-[#c91b68] "/></span>  {' '}
              <a 
                href="mailto:kiyazewdut@gmail.com"
                className="hover:text-primary transition-colors"
              >
                kiyazewdut@gmail.com
              </a>
            </p>
            <p className="text-[#9a9da0] text-medium flex items-center gap-2 mb-2">
             <span> <IoLocationOutline size={24} className=" text-[#c91b68]"/></span> Addis Ababa, Ethiopia
            </p>
            <p className="text-[#9a9da0] text-medium">
              🟢 Available for Work
            </p>
          </div>

        </div>

            {/* Social Media Icons - Top */}
        <div className="flex justify-center gap-8 mb-12 pb-12">
          <a 
            href="https://www.linkedin.com/in/kiya-zewdu" 
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#9a9da0] hover:text-[#809fff] transition-colors text-3xl"
            title="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a 
            href="https://github.com/Kiyazed" 
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#9a9da0] hover:text-[#809fff] transition-colors text-3xl"
            title="GitHub"
          >
            <FaGithub />

          </a>
          <a 
            href="https://twitter.com/kiyazewdu" 
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#9a9da0] hover:text-[#809fff] transition-colors text-3xl"
            title="Twitter"
          >
            <FaSquareXTwitter />

          </a>
          <a 
            href="https://www.behance.net/kiyazewd" 
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#9a9da0] hover:text-[#809fff] transition-colors text-3xl"
            title="Behance"
          >
            <FaSquareBehance />

          </a>
        </div>
        {/* Divider */}
        <div className="border-t border-[#2a2d32] my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between">
          
          {/* Copyright */}
          <p className="text-[#5a5d60] text-sm">
            © {currentYear} Kiya Zewdu. All rights reserved.
          </p>


        </div>

      </div>
    </footer>
  );
}