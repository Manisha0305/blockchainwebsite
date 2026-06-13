import {
  Twitter,
  Github,
  Linkedin,
} from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    explorers: [
      { name: " Scan", href: "https://scan.com/" },
      { name: "Developer Portal", href: "#" },
      { name: "Secure Bridge", href: "/bridge" },
    ],
    products: [
      { name: "Individuals", href: "/individuals" },
      { name: "Business", href: "/business" },
    ],
    company: [
      { name: "About Us", href: "/about" },
      { name: "FAQ", href: "/faq" },
      { name: "Feature", href: "/feature" },
      { name: "Ecosystem", href: "/ecosystem" },
      { name: "Get Started", href: "/get-start" },
    ],
    legal: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
    ],
  };

  return (
    <footer className="relative bg-black text-white pt-24 pb-12 px-6 overflow-hidden">

      {/* ===== Animated Background Glow ===== */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-600/20 blur-[180px] rounded-full animate-pulseSlow pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* ================= Newsletter Section ================= */}
        <div className=" mb-4 lg:col-span-2 bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 hover:border-blue-800/40 transition">
        <div className="mb-20 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
            Stay Updated with 
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto text-sm md:text-base">
            Get the latest updates, ecosystem news, and product launches delivered directly to your inbox.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-5 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm focus:outline-none focus:ring-2 focus:ring-blue-800"
            />
            <button className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-800 to-indigo-600 text-white text-sm font-medium shadow-lg hover:scale-105 transition">
              Subscribe
            </button>
          </div>
        </div>
        </div>

        {/* ================= Main Grid ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 mb-16 text-center sm:text-left">

          {/* Brand */}
          <div className="lg:col-span-2 text-center sm:text-left">
            <img src="https://static.vecteezy.com/system/resources/thumbnails/059/134/017/small/elegant-modern-a-quantum-computer-processing-complex-data-cool-blue-lighting-abstract-art-style-high-quality-png.png" alt="" className="h-14 mb-6 mx-auto sm:mx-0"/>

            <p className="text-gray-400 text-sm leading-relaxed max-w-md mb-8">
              A next-generation Layer 2 scaling solution built for speed,
              security, and seamless decentralized innovation.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 justify-center sm:justify-start">
              {[Twitter, Github, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="p-3 rounded-full bg-white/10 border border-white/10 hover:bg-gradient-to-r hover:from-blue-800 hover:to-indigo-600 transition-all duration-300 hover:scale-110"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: "Explorers", links: footerLinks.explorers },
            { title: "Products", links: footerLinks.products },
            { title: "Company", links: footerLinks.company },
          ].map((section, idx) => (
            <div key={idx} className="text-center sm:text-left">
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-6 text-gray-300">
                {section.title}
              </h4>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-400 text-sm hover:text-white transition-colors duration-300 relative group"
                    >
                      {link.name}
                      <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-blue-400 to-indigo-500 transition-all duration-300 group-hover:w-full" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* ================= Bottom Bar ================= */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">

          <div className="text-sm text-gray-500 text-center md:text-left">
            © {currentYear} . All rights reserved.
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
            {footerLinks.legal.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-white transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>

        </div>

      </div>
    </footer>
  );
}
