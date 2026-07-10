import { useState } from "react";
import { AiOutlineMail } from "react-icons/ai";
import { IoLocationOutline } from "react-icons/io5";
import { FaLinkedin, FaSquareBehance } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mailto fallback — replace with a form service (Formspree, EmailJS, etc.) when ready
    const mailto = `mailto:kiyazewdut@gmail.com?subject=${encodeURIComponent(
      formData.subject || "Portfolio Enquiry"
    )}&body=${encodeURIComponent(
      `Hi Kiya,\n\nMy name is ${formData.name}.\n\n${formData.message}\n\nReply to: ${formData.email}`
    )}`;
    window.location.href = mailto;
    setSubmitted(true);
  };

  const socials = [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/kiya-zewdu",
      icon: <FaLinkedin />,
    },
    {
      label: "GitHub",
      href: "https://github.com/Kiyazed",
      icon: <FaGithub />,
    },
    {
      label: "Twitter",
      href: "https://twitter.com/kiyazewdu",
      icon: <FaSquareXTwitter />,
    },
    {
      label: "Behance",
      href: "https://www.behance.net/kiyazewd",
      icon: <FaSquareBehance />,
    },
  ];

  return (
    <section className="min-h-screen bg-[#0d0f12] pt-28 pb-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-16">
          <p className="text-[#c91b68] font-semibold tracking-widest text-sm mb-4">
            GET IN TOUCH
          </p>
          <h1 className="text-4xl lg:text-5xl font-bold text-[#c7cacc] leading-tight mb-4">
            Let's work{" "}
            <span className="text-[#c91b68]">together</span>
          </h1>
          <div className="w-24 h-1 bg-[#c91b68] rounded"></div>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* LEFT — Info */}
          <div>
            <p className="text-[#9a9da0] text-lg leading-relaxed mb-10">
              Whether you have a project in mind, want to collaborate, or just want to say hi😊 my inbox is always open. I'll get back to you within 24 hours.
            </p>

            {/* Contact details */}
            <div className="space-y-5 mb-10">
              <a
                href="mailto:kiyazewdut@gmail.com"
                className="flex items-center gap-4 group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#1a1c20] border border-[#c91b68]/30 flex items-center justify-center text-[#c91b68] text-xl group-hover:bg-[#809fff] group-hover:text-[#c7cacc] transition-all duration-200">
                  <AiOutlineMail />
                </div>
                <div>
                  <p className="text-xs text-[#5a5d60] uppercase tracking-wide mb-0.5">Email</p>
                  <p className="text-[#c7cacc] font-medium group-hover:text-[#809fff] transition-colors">
                    kiyazewdut@gmail.com
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#1a1c20] border border-[#c91b68]/30 flex items-center justify-center text-[#c91b68] text-xl">
                  <IoLocationOutline />
                </div>
                <div>
                  <p className="text-xs text-[#5a5d60] uppercase tracking-wide mb-0.5">Location</p>
                  <p className="text-[#c7cacc] font-medium">Addis Ababa, Ethiopia</p>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div>
              <p className="text-xs text-[#5a5d60] uppercase tracking-wide mb-4">Find me on</p>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={s.label}
                    className="w-11 h-11 rounded-xl bg-[#1a1c20] border border-[#c91b68]/30 flex items-center justify-center text-[#c91b68] text-xl hover:bg-[#809fff] hover:text-[#c7cacc] hover:border-[#809fff] transition-all duration-200"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — Form */}
          <div className="bg-[#0d0f12] border border-[#1e2126] rounded-2xl shadow-none p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full py-16 text-center">
                <div className="text-5xl mb-4">✉️</div>
                <h3 className="text-2xl font-bold text-[#c7cacc] mb-2">Message sent!</h3>
                <p className="text-gray-500">Thanks for reaching out. I'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-[#c7cacc] mb-1.5" htmlFor="name">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full border border-[#1e2126] bg-[#13161a] rounded-xl px-4 py-3 text-sm text-[#c7cacc] placeholder-[#3a3d42] focus:outline-none focus:border-[#c91b68] focus:ring-1 focus:ring-[#c91b68] transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#c7cacc] mb-1.5" htmlFor="email">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full border border-[#1e2126] bg-[#13161a] rounded-xl px-4 py-3 text-sm text-[#c7cacc] placeholder-[#3a3d42] focus:outline-none focus:border-[#c91b68] focus:ring-1 focus:ring-[#c91b68] transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#c7cacc] mb-1.5" htmlFor="subject">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="What's this about?"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full border border-[#1e2126] bg-[#13161a] rounded-xl px-4 py-3 text-sm text-[#c7cacc] placeholder-[#3a3d42] focus:outline-none focus:border-[#c91b68] focus:ring-1 focus:ring-[#c91b68] transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#c7cacc] mb-1.5" htmlFor="message">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    placeholder="Tell me about your project, idea, or question..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full border border-[#1e2126] bg-[#13161a] rounded-xl px-4 py-3 text-sm text-[#c7cacc] placeholder-[#3a3d42] focus:outline-none focus:border-[#c91b68] focus:ring-1 focus:ring-[#c91b68] transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#c91b68] text-[#c7cacc] font-semibold py-3.5 rounded-xl hover:bg-[#a01554] transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  Send Message
                  <span>→</span>
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
