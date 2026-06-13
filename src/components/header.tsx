import { useState, useRef, useEffect } from "react";
import {
  ChevronDown,
  Newspaper,
  Code,
  Star,
  Bot,
  // Coins,
  Scan,
  GitCompare,
  Globe2,
  Globe,
} from "lucide-react";
import { ModeToggle } from "./mode-toggle";


/* ---------------- DATA ---------------- */

const Resources = [
  {
    title: " Scan (Explorer)",
    desc: "Track  blocks and transactions in real time.",
    icon: <Scan className="text-blue-400 shrink-0" />,
    link: "#"
  },
  // {
  //   title: "Instant Faucet",
  //   desc: "Get test tokens instantly on .",
  //   icon: <Coins className="text-purple-400 shrink-0" />,
  //    link: "/faucet"
  // },
  {
    title: "Secure Bridge",
    desc: "Transfer wUSDT between BSC and MyChain with ultra-low slippage and fast confirmations.",
    icon: <GitCompare className="text-cyan-400 shrink-0" />,
     link: "#"
  },
  {
    title: "Developer Portal",
    desc: "The fastest way to deploy smart contracts with confidence.",
    icon: <Code className="text-blue-500 shrink-0" />,
     link: ""
  },
];

const Company = [
  { title: "About", icon: <Newspaper className="text-blue-400 shrink-0" />, link: "/about" },
  { title: "Feature", icon: <Star className="text-purple-400 shrink-0" />, link: "/feature" },
  { title: "Ecosystem", icon: <Globe2 className="text-cyan-400 shrink-0" />, link:"/ecosystem" },
  // { title: "Contact", icon: <Receipt className="text-blue-500 shrink-0" /> },
  { title: "FAQ", icon: <Bot className="text-cyan-400 shrink-0" />, link:"/faq" },
  { title: "Get Started", icon: <Bot className="text-cyan-400 shrink-0" />, link:"/get-start" },
];

const More = [
  { title: "Individuals", link: "/individuals" },
  { title: "Business", link: "/business" },
  { title: "Privacy Policy", link: "/privacy" },
  { title: "Terms & Condition", link: "/terms" },
];

/* ---------------- COMPONENT ---------------- */

export function Header() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<null | "explorers" | "products">(null);
 const currentYear = new Date().getFullYear();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const NavItem = ({
    label,
    id,
    hasDropdown = true,
  }: {
    label: string;
    id: string;
    hasDropdown?: boolean;
  }) => (
    <div className="relative">
  <button
    onClick={() => setActiveMenu(activeMenu === id ? null : id)}
    className={`
      flex items-center gap-1.5
      px-3 py-2
      sm:px-3 sm:py-1.5
      md:px-4 md:py-2
      rounded-full
      text-xs sm:text-sm
      font-medium
      transition-all duration-200
      active:scale-95
      ${
        activeMenu === id
          ? "bg-gray-100 text-blue-600"
          : "text-gray-600  hover:bg-gray-50 hover:text-black"
      }
    `}
  >
    <span className="whitespace-nowrap">{label}</span>

    {hasDropdown && (
      <ChevronDown
        size={14}
        className={`
          transition-transform duration-200
          ${activeMenu === id ? "rotate-180" : ""}
          sm:size-[14px]
          md:size-[16px]
        `}
      />
    )}
  </button>
</div>

  );

  return (
  <div>
    {/* ================= NAVBAR ================= */}
    <nav
      className="
      fixed top-2 inset-x-0 z-50
      mx-auto w-[96%] max-w-7xl
      bg-gradient-to-r from-black to-blue-900
      backdrop-blur-2xl
      border border-white/10
      shadow-[0_8px_30px_rgb(0,0,0,0.25)]
      rounded-2xl
      hover:border-blue-500

      px-6 lg:px-10
      py-4
    "
    >
      <div className="flex items-center justify-between gap-6">
        {/* Logo */}
        <a href="/">
          <div className="flex items-center gap-3 font-extrabold text-xl tracking-wide text-white">
            <img src="https://static.vecteezy.com/system/resources/thumbnails/059/134/017/small/elegant-modern-a-quantum-computer-processing-complex-data-cool-blue-lighting-abstract-art-style-high-quality-png.png" alt="" className="h-12 w-auto" />
          </div>
        </a>

       {/* Desktop Nav */}
<div className="hidden md:flex items-center gap-4">
  {[
    { label: "Resources", id: "explorers" },
    { label: "Company", id: "products" },
    { label: "More", id: "more" },
  ].map((item) => {
    const isActive = activeMenu === item.id;

    return (
      <button
        key={item.id}
        onClick={() => setActiveMenu(item.id as any)}
        className={`
          group relative flex items-center gap-2 px-4 py-2 rounded-full
          text-sm font-medium transition-all duration-300
          ${isActive 
            ? "bg-blue-600/20 text-white shadow-lg shadow-blue-500/20" 
            : "text-gray-300 hover:text-white hover:bg-white/5"
          }
        `}
      >
        {item.label}

        {/* Dropdown Icon */}
        <ChevronDown
          size={16}
          className={`
            transition-all duration-300
            ${isActive ? "rotate-180 text-blue-400" : "group-hover:text-blue-400"}
          `}
        />

        {/* Animated Bottom Line */}
        <span
          className={`
            absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] rounded-full
            bg-gradient-to-r from-blue-500 to-indigo-500
            transition-all duration-300
            ${isActive ? "w-0" : "w-0 group-hover:w-0"}
          `}
        />
      </button>
    );
  })}
</div>


      </div>

      {/* ================= MEGA MENU ================= */}
      {activeMenu && (
  <div className="hidden md:block">
    <div
      ref={menuRef}
      className="absolute left-1/2 -translate-x-1/2 top-full mt-6 w-[95vw] max-w-6xl z-50"
    >
      <div
        className="
          bg-white
          text-gray-900
          rounded-3xl
          shadow-[0_30px_90px_rgba(0,0,0,0.12)]
          border border-gray-200
          overflow-hidden
          animate-in fade-in slide-in-from-top-3 duration-300
        "
      >
        <div className="grid grid-cols-12">

          {/* ================= LEFT FEATURE PANEL ================= */}
          <div className="col-span-4 p-10 bg-gray-50 border-r border-gray-200 flex flex-col justify-between">

            {/* RESOURCES */}
            {activeMenu === "explorers" && (
              <>
                <div>
                  <span className="text-xs uppercase tracking-wider text-blue-600 font-semibold">
                    Resources
                  </span>

                  <h3 className="text-2xl font-bold mt-4">
                    Developer Toolkit
                  </h3>

                  <p className="text-sm text-gray-600 mt-4 leading-relaxed">
                    Documentation, APIs, SDKs, and explorers designed
                    to help you build scalable blockchain applications.
                  </p>
                </div>

                <a
                  href="/about"
                  className="mt-10 inline-flex items-center text-sm font-semibold text-blue-600 hover:underline"
                >
                  View More →
                </a>
              </>
            )}

            {/* PRODUCTS */}
            {activeMenu === "more" && (
              <>
                <div>
                  <span className="text-xs uppercase tracking-wider text-blue-600 font-semibold">
                    Products
                  </span>

                  <h3 className="text-2xl font-bold mt-4">
                    Infrastructure Suite
                  </h3>

                  <p className="text-sm text-gray-600 mt-4 leading-relaxed">
                    Enterprise-grade blockchain solutions powering
                    next-generation decentralized platforms.
                  </p>
                </div>

                <a
                  href="/#"
                  className="mt-10 inline-flex items-center text-sm font-semibold text-blue-600 hover:underline"
                >
                  Explore Products →
                </a>
              </>
            )}

            {/* MORE */}
            {activeMenu === "products" && (
  <>
    <div>
      <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
        Network
      </span>

      <h3 className="text-3xl font-bold mt-4 leading-tight">
        Powering
        <br />
        the Ecosystem
      </h3>

      <p className="text-sm text-gray-600 mt-6 leading-relaxed max-w-xs">
        Explore governance, validator programs, grants,
        and community initiatives driving decentralized growth.
      </p>
    </div>

    <a
      href="/#"
      className="
        mt-12 inline-flex items-center justify-center
        px-5 py-3 rounded-xl
        bg-blue-700 text-white text-sm font-semibold
        hover:bg-blue-800 transition
      "
    >
      Visit Community Portal
    </a>
  </>
)}


          </div>

          {/* ================= RIGHT CONTENT ================= */}
          <div className="col-span-8 p-10">

            {/* RESOURCES GRID */}
            {activeMenu === "explorers" && (
              <div className="grid sm:grid-cols-2 gap-8">
                {Resources.map((item) => (
                  <a
                    key={item.title}
                    href={item.link}
                    className="
                      group flex gap-4 p-5 rounded-2xl
                      border border-transparent
                      hover:border-gray-200
                      hover:bg-gray-50
                      transition-all duration-300
                    "
                  >
                    <div className="text-blue-600 group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>

                    <div>
                      <h4 className="font-semibold text-sm group-hover:text-blue-600 transition">
                        {item.title}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            )}

            {/* PRODUCTS GRID */}
            {activeMenu === "products" && (
              <div className="grid sm:grid-cols-2 gap-8">
                {Company.map((item) => (
                  <a
                    key={item.title}
                    href={item.link}
                    className="
                      group flex gap-4 p-6 rounded-2xl
                      border border-gray-200
                      hover:shadow-lg
                      hover:-translate-y-1
                      transition-all duration-300
                    "
                  >
                    <div className="text-purple-600 group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>

                    <div>
                      <h4 className="font-semibold text-sm group-hover:text-purple-600 transition">
                        {item.title}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">
                        Scalable blockchain solution
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            )}

            {/* MORE GRID */}
            {activeMenu === "more" && (
  <div className="flex flex-col divide-y divide-gray-200">

    {More.map((item) => (
      <a
        key={item.title}
        href={item.link}
        className="
          group flex items-center justify-between
          py-6
          text-lg font-semibold text-gray-800
          hover:text-blue-600
          transition-colors duration-300
        "
      >
        <span>{item.title}</span>

        <span className="
          text-gray-400
          group-hover:translate-x-2
          group-hover:text-blue-600
          transition-all duration-300
        ">
          →
        </span>
      </a>
    ))}

  </div>
)}


          </div>

        </div>
      </div>
    </div>
  </div>
)}


    </nav>

    {/* ================= MOBILE SIDEBAR ================= */}
   {/* Mobile Menu Overlay */}
<div
  className={`fixed inset-0 z-[60] md:hidden transition-all duration-500 ${
    isMobileOpen
      ? "opacity-100 pointer-events-auto"
      : "opacity-0 pointer-events-none"
  }`}
>
  {/* Dark Blur Background */}
  <div
    className={`absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-500 ${
      isMobileOpen ? "opacity-100" : "opacity-0"
    }`}
    onClick={() => setIsMobileOpen(false)}
  />

  {/* Slide Up Glass Panel */}
  <div className="absolute inset-0 flex items-end justify-center">
    <div
      className={`w-full max-w-md max-h-[90vh] overflow-y-auto
        bg-white/80 backdrop-blur-xl
        rounded-t-3xl shadow-[0_-20px_60px_rgba(0,0,0,0.35)]
        px-6 pt-6 pb-8
        transform transition-all duration-500
        ${
          isMobileOpen
            ? "translate-y-0 opacity-100"
            : "translate-y-full opacity-0"
        }
      `}
    >
      {/* Drag Indicator */}
      <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mb-6" />

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <span className="font-bold text-2xl tracking-wide bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
          
        </span>

        <button
          onClick={() => setIsMobileOpen(false)}
          className="w-10 h-10 rounded-full bg-linear-to-br from-blue-500 to-blue-600 text-white shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition"
        >
          ✕
        </button>
      </div>

      {/* Dropdown Sections */}
      {[
        { key: "explorers", label: "Resources", data: Resources },
        { key: "products", label: "Company", data: Company },
        { key: "more", label: "More", data: More },
      ].map(({ key, label, data }) => (
        <div key={key} className="mb-6">

          <button
            onClick={() =>
              setMobileDropdown(
                mobileDropdown === key ? null : (key as any)
              )
            }
            className="flex justify-between items-center w-full font-semibold text-lg py-3"
          >
            {label}

            <ChevronDown
              size={18}
              className={`transition-all duration-300 ${
                mobileDropdown === key
                  ? "rotate-180 text-blue-600"
                  : "text-gray-500"
              }`}
            />
          </button>

          <div
            className={`overflow-hidden transition-all duration-500 ${
              mobileDropdown === key ? "max-h-[500px] mt-4" : "max-h-0"
            }`}
          >
            <div className="space-y-3">
              {data.map((item: any, index: number) => (
                <a
                  key={item.title}
                  href={item.link}
                  className="flex gap-3 items-center text-sm text-gray-700
                             bg-white rounded-xl px-4 py-3
                             shadow-sm hover:shadow-md
                             hover:bg-blue-50 hover:text-blue-600
                             transition-all duration-300"
                  style={{
                    transitionDelay:
                      mobileDropdown === key
                        ? `${index * 60}ms`
                        : "0ms",
                  }}
                >
                  {item.icon && (
                    <span className="text-blue-600">
                      {item.icon}
                    </span>
                  )}
                  {item.title}
                </a>
              ))}
            </div>
          </div>

        </div>
      ))}

      {/* Footer */}
      <div className="mt-10 pt-6 border-t border-gray-200 flex justify-between items-center">
        <button className="flex gap-2 items-center text-gray-600 hover:text-blue-600 transition">
           © {currentYear} . All rights reserved.
        </button>

        {/* <ModeToggle /> */}
      </div>
    </div>
  </div>
</div>

{/* Floating Action Button */}
<button
  onClick={() => setIsMobileOpen(true)}
  className="fixed bottom-6 right-6 md:hidden w-14 h-14 rounded-full z-[70]
             bg-linear-to-br from-blue-600 to-blue-500 text-white
             shadow-[0_15px_40px_rgba(59,130,246,0.5)]
             hover:scale-110 active:scale-95
             transition-all duration-300"
>
  ☰
</button>


  </div>
);


}
