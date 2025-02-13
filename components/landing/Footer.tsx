"use client";

import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Instagram } from "lucide-react";

const footerLinks = {
  Product: [
    { name: "Features", href: "#features" },
    { name: "How it Works", href: "#about" },
    { name: "Contact", href: "" },
    { name: "Terms", href: "/terms" },
    { name: "Privacy", href: "/privacy" },
  ],
};

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/justdateclub/",
    icon: Instagram,
  },
];

export const Footer = () => {
  return (
    <footer className="bg-navy-50 border-t border-navy-100">
      <div className="container mx-auto px-6 py-12">
        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Logo and Description Section */}
          <div className="md:col-span-5 lg:col-span-4">
            <div className="max-w-xs mx-auto md:mx-0">
              <Logo size={45} />
              <p className="mt-4 text-navy-600">
                Connecting visionary founders to build the next generation of
                world-changing startups.
              </p>
              {/* Social Links */}
              <motion.div
                className="flex gap-4 mt-6 justify-center md:justify-start"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                {socialLinks.map((item, index) => (
                  <motion.div
                    key={item.name}
                    whileHover={{
                      scale: 1.2,
                      rotate: 10,
                      transition: { type: "spring", stiffness: 300 },
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={item.href}
                      className="text-navy-500 hover:text-navy-700"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <item.icon size={30} />
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-6 lg:col-span-8">
            <div className="flex flex-wrap justify-center md:justify-end gap-8">
              {/* Links Sections */}
              {Object.entries(footerLinks).map(([title, links]) => (
                <div
                  key={title}
                  className="text-center md:text-right flex-1 min-w-[200px] max-w-[250px]"
                >
                  <h3 className="font-display font-bold text-navy-800 mb-4">
                    {title}
                  </h3>
                  <ul className="space-y-3">
                    {links.map((link) => (
                      <li key={link.name}>
                        <Link
                          href={link.href}
                          className={cn(
                            "text-navy-600 hover:text-pink-600 transition-colors",
                            "block w-full text-center md:text-right",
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
              {new Date().getFullYear()} JustDate. All rights reserved.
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
