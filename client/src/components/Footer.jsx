import { useState } from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [glowPosition, setGlowPosition] = useState({ x: 18, y: 30 });

  const footerLinks = {
    company: [
      { name: "Home", href: "#home" },
      { name: "About Us", href: "#about" },
      { name: "Careers", href: "#careers" },
      { name: "Contact", href: "#contact" },
      { name: "Blog", href: "#blog" },
    ],
    services: [
      { name: "CRM Systems", href: "#services" },
      { name: "Mobile Apps", href: "#services" },
      { name: "Web Development", href: "#services" },
      { name: "Digital Marketing", href: "#services" },
      { name: "WordPress & Drupal", href: "#services" },
      { name: "Static Websites", href: "#services" },
      { name: "Ecommerce", href: "#services" },
    ],
  };

  const socialLinks = [
    {
      name: "Facebook",
      href: "https://facebook.com",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path d="M14 8h2V4h-3c-3 0-5 2-5 5v3H6v4h2v4h4v-4h3l1-4h-4V9c0-.6.4-1 1-1h1Z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path d="M6.5 10v8" />
          <path d="M6.5 6v.01" />
          <path d="M11 18v-8" />
          <path d="M11 13.5c0-2.1 1.3-3.5 3.2-3.5 2.1 0 3.3 1.4 3.3 4v4" />
          <path d="M4 4h16v16H4z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: "https://instagram.com",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <rect width="16" height="16" x="4" y="4" rx="5" />
          <circle cx="12" cy="12" r="3.2" />
          <path d="M16.8 7.2h.01" />
        </svg>
      ),
    },
  ];

  const linkClass =
    "group/link relative inline-flex pl-0 text-sm text-neutral-400 transition-all duration-300 before:absolute before:left-0 before:top-1/2 before:h-[1px] before:w-0 before:-translate-y-1/2 before:bg-gradient-to-r before:from-orange-500 before:to-rose-500 before:transition-all before:duration-300 hover:pl-4 hover:text-white hover:tracking-wide hover:before:w-3";

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <div
        className="group relative w-full px-6 py-16 sm:px-8 md:py-20 lg:px-12"
        onMouseMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          setGlowPosition({
            x: ((event.clientX - rect.left) / rect.width) * 100,
            y: ((event.clientY - rect.top) / rect.height) * 100,
          });
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-96 w-96 rounded-full bg-gradient-to-tr from-orange-500/10 via-rose-500/5 to-transparent opacity-0 blur-[120px] transition-opacity duration-700 group-hover:opacity-100"
          style={{
            left: `${glowPosition.x}%`,
            top: `${glowPosition.y}%`,
            transform: "translate(-50%, -50%)",
          }}
        />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 lg:gap-20">
            <div className="md:col-span-5">
              <a href="#home" className="inline-flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-500/30 bg-orange-500/10 text-xl font-black text-orange-200 shadow-[0_0_40px_rgba(249,115,22,0.18)]">
                  C
                </span>
                <span className="text-4xl font-black tracking-tight text-white sm:text-5xl">
                  Cloudio
                </span>
              </a>

              <p className="mt-7 max-w-md text-sm leading-7 text-neutral-400 sm:text-base">
                Enterprise-grade software, mobile experiences, and cloud systems
                shaped for companies that need digital products with presence,
                speed, and long-term reliability.
              </p>

              <div className="mt-9 flex items-center gap-3">
                {socialLinks.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-3 text-neutral-400 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:border-orange-500 hover:text-white"
                    aria-label={item.name}
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>

            <div className="md:col-span-3">
              <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.32em] text-orange-300">
                Company
              </h3>
              <ul className="space-y-4">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className={linkClass}>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.32em] text-orange-300">
                Services
              </h3>
              <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                {footerLinks.services.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className={linkClass}>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-16 flex flex-col gap-6 border-t border-neutral-800/80 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-xs uppercase tracking-wider text-neutral-500">
              Copyright {currentYear} Cloudio. All rights reserved.
            </p>

            <div className="flex flex-wrap gap-6">
              {["Privacy Policy", "Terms"].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="relative pb-2 text-xs font-medium uppercase tracking-[0.22em] text-neutral-500 transition-colors duration-300 after:absolute after:bottom-0 after:left-1/2 after:h-1 after:w-1 after:-translate-x-1/2 after:scale-0 after:rounded-full after:bg-orange-400 after:transition-transform after:duration-300 hover:text-white hover:after:scale-100"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
