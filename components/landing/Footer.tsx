"use client";

import Link from "next/link";
import Logo from "../ui/Logo";
import { motion } from "framer-motion";
import { useTheme } from "@/lib/ThemeContext";
import { cn } from "@/lib/utils";

const footerLinks = {
  Product: [
    { name: "Features", href: "#features" },
    { name: "How it Works", href: "#about" },
  ],
  Company: [
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ],
};

const socialLinks = [
  { name: "Twitter", href: "https://twitter.com", icon: "𝕏" },
  { name: "LinkedIn", href: "https://linkedin.com", icon: "in" },
  { name: "GitHub", href: "https://github.com", icon: "⌘" },
];

export const Footer = () => {
  const { currentTheme } = useTheme();

  return (
    <footer className="bg-navy-50 border-t border-navy-100">
      <div className="container mx-auto px-4 sm:px-6 py-12">
        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Logo and Description Section */}
          <div className="md:col-span-5 lg:col-span-4">
            <div className="max-w-xs mx-auto md:mx-0">
              <Logo size={45} />
              <p className="mt-4 text-navy-600">
                Connecting visionary founders to build the next generation of world-changing startups.
              </p>
              {/* Social Links */}
              <div className="flex gap-4 mt-6 justify-center md:justify-start">
                {socialLinks.map((link) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-navy-600 hover:text-emerald-500 transition-colors shadow-sm hover:shadow-md"
                    aria-label={link.name}
                  >
                    {link.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-7 lg:col-span-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
              {/* Links Sections */}
              {Object.entries(footerLinks).map(([title, links]) => (
                <div key={title} className="text-center md:text-left">
                  <h3 className="font-display font-bold text-navy-800 mb-4">{title}</h3>
                  <ul className="space-y-3">
                    {links.map((link) => (
                      <li key={link.name}>
                        <Link
                          href={link.href}
                          className={cn(
                            "text-navy-600 hover:text-pink-600 transition-colors",
                            "block w-full text-center md:text-left"
                          )}
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-navy-100 mt-12 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <p className="text-navy-600 order-2 sm:order-1">
              © {new Date().getFullYear()} Launchpad. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-navy-500 order-1 sm:order-2">
              <span>Powered by</span>
              <motion.svg
                width={24}
                height={24}
                viewBox="0 0 100 100"
                className="text-primary-500"
              >
                <rect
                  x="10"
                  y="10"
                  width="80"
                  height="80"
                  rx="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  d="M35 30v25c0 5 4 10 10 10h10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d="M65 45c0-2.5-2-4.5-4.5-4.5S56 42.5 56 45c0 2.5 4.5 4.5 4.5 4.5s4.5-2 4.5-4.5z"
                  fill="currentColor"
                />
              </motion.svg>
              <span className="font-display font-bold text-base">
                <span className="text-primary-600">Just</span>
                <span className="text-secondary-600">Date</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;