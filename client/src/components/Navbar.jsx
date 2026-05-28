import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Products", path: "/projects" },
  { name: "Services", path: "/services" },
  { name: "Careers", path: "/careers" },
  { name: "Blogs", path: "/blogs" },
  { name: "Contact", path: "/contact" },
];

function NavItem({ link, isActive, useLightNav }) {
  const linkTone = useLightNav
    ? isActive
      ? "text-orange-400"
      : "text-white/70 hover:text-white"
    : isActive
      ? "text-orange-500"
      : "text-gray-600 hover:text-orange-500";

  return (
    <Link
      to={link.path}
      className={`group relative inline-flex items-center gap-2.5 text-sm font-medium tracking-wide transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 ${linkTone} ${
        useLightNav ? "focus-visible:ring-offset-transparent" : "focus-visible:ring-offset-white"
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-1 w-1 shrink-0 rounded-full bg-orange-500 transition-opacity duration-300 ${
          isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
      />
      {link.name}
    </Link>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const useLightNav = !scrolled && location.pathname === "/";

  return (
    <>
      <header
        className={`fixed top-0 left-0 z-50 w-full font-jakarta transition-all duration-500 ${
          scrolled ? "px-4 md:px-8" : "px-5 md:px-10 lg:px-14"
        }`}
      >
        <nav
          aria-label="Main navigation"
          className={`transition-all duration-500 ${
            scrolled
              ? "mx-auto mt-3 max-w-[96rem] border border-gray-100/90 border-b-gray-100 bg-white/80 py-3 shadow-[0_8px_30px_rgba(255,94,20,0.08)] backdrop-blur-md"
              : "border border-transparent bg-transparent py-6"
          }`}
        >
          <div className="flex items-center gap-4 px-4 md:px-6 lg:px-8">
            <Link
              to="/"
              className={`shrink-0 text-xl font-extrabold tracking-tight transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 md:text-2xl ${
                useLightNav
                  ? "focus-visible:ring-offset-transparent"
                  : "focus-visible:ring-offset-white"
              }`}
            >
              <span className={useLightNav ? "text-orange-400" : "text-orange-500"}>
                Cloud
              </span>
              <span className={useLightNav ? "text-white" : "text-gray-900"}>Rion</span>
            </Link>

            <div className="ml-6 hidden items-center gap-7 lg:ml-14 lg:flex xl:ml-24 xl:gap-8">
              {navLinks.map((link) => (
                <NavItem
                  key={link.path}
                  link={link}
                  isActive={location.pathname === link.path}
                  useLightNav={useLightNav}
                />
              ))}
            </div>

            <div className="ml-auto flex items-center gap-3">
              <button
                type="button"
                className="hidden bg-gradient-to-r from-orange-500 to-pink-500 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-white transition-all duration-300 hover:from-orange-600 hover:to-pink-600 hover:shadow-lg hover:shadow-orange-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 lg:inline-block"
              >
                Book a Demo
              </button>

              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                onClick={() => setIsOpen((prev) => !prev)}
                className={`inline-flex h-11 w-11 items-center justify-center transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 lg:hidden ${
                  useLightNav ? "text-white" : "text-gray-900"
                }`}
              >
                {isOpen ? <X size={24} strokeWidth={1.75} /> : <Menu size={24} strokeWidth={1.75} />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close menu overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-[60] bg-gray-900/50 backdrop-blur-sm lg:hidden"
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-sm flex-col bg-white shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
                <span className="text-lg font-extrabold tracking-tight">
                  <span className="text-orange-500">Cloud</span>
                  <span className="text-gray-900">Rion</span>
                </span>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex h-11 w-11 items-center justify-center text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                >
                  <X size={24} strokeWidth={1.75} />
                </button>
              </div>

              <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-6">
                {navLinks.map((link, i) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.04 }}
                    >
                      <Link
                        to={link.path}
                        onClick={() => setIsOpen(false)}
                        className={`flex min-h-[3.25rem] items-center gap-3 rounded-sm px-4 text-lg font-medium tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                          isActive
                            ? "bg-orange-50 text-orange-500"
                            : "text-gray-700 hover:bg-gray-50 hover:text-orange-500"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full bg-orange-500 ${
                            isActive ? "opacity-100" : "opacity-0"
                          }`}
                        />
                        {link.name}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="border-t border-gray-100 p-6">
                <button
                  type="button"
                  className="w-full bg-gradient-to-r from-orange-500 to-pink-500 px-5 py-4 text-xs font-semibold uppercase tracking-widest text-white transition-all duration-300 hover:from-orange-600 hover:to-pink-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                >
                  Book a Demo
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
