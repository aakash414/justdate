"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Logo } from "@/components/ui/Logo";
import { useTheme } from "@/lib/ThemeContext";
import { useGetUserById } from "@/hooks/user-hook";

const navConfig = {
  pink: {
    logo: "JustDate",
    buttonText: "Host an Event",
    buttonLink: "/host",
  },
  "green-primary": {
    logo: "CoFounder",
    buttonText: "Apply Now",
    buttonLink: "/apply",
  },
  "blue-primary": {
    logo: "JustBusiness",
    buttonText: "Get Started",
    buttonLink: "/start",
  },
};

export const MainNav = () => {
  const { currentTheme } = useTheme();
  const themeKey = currentTheme as keyof typeof navConfig;
  const config = navConfig[themeKey];
  const { data } = useGetUserById("021203e2-304f-4518-a4e0-09d3939b6e03");
  console.log("data", data);

  const colorClass = currentTheme;
  const secondaryColorClass = currentTheme.replace("primary", "secondary");

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-lg"
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center">
          <Logo text={config.logo} size={45} />
        </Link>

        <div className="flex items-center space-x-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`bg-gradient-to-r from-${colorClass}-500 to-${secondaryColorClass}-500 text-${secondaryColorClass}-100 px-4 py-2 rounded-full font-semibold text-sm shadow-sm hover:shadow-md transition-shadow hidden md:block`}
            onClick={() => (window.location.href = config.buttonLink)}
          >
            {config.buttonText}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`bg-gradient-to-r from-${colorClass}-500 to-${secondaryColorClass}-500 text-${secondaryColorClass}-100 px-4 py-2 rounded-full font-semibold text-sm shadow-sm hover:shadow-md transition-shadow blue-primart`}
            onClick={() => {
              if (data) {
                window.location.href = "rooms";
              } else {
                window.location.href = "signin";
              }
            }}
          >
            {data ? "Rooms" : "Login"}
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
};
