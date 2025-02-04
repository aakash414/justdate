"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Logo } from "@/components/ui/Logo";
import { useTheme } from "@/lib/ThemeContext";
import { useGetCurrentUser } from "@/hooks/user-hook";
import { useState } from "react";
import useSupabaseBrowser from "@/utils/supabase/browser-client";
import { useRouter, useSearchParams } from "next/navigation";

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
  const router = useRouter();
  const [isGoogleLoading, setIsGoogleLoading] = useState<boolean>(false);
  const supabase = useSupabaseBrowser();
  const searchParams = useSearchParams();
  const next = searchParams.get("next");
  const { currentTheme } = useTheme();
  const themeKey = currentTheme as keyof typeof navConfig;
  const config = navConfig[themeKey];
  const { data } = useGetCurrentUser();
  const isAuthenticated = data !== null;
  const [showLogout, setShowLogout] = useState(false);
  console.log(data);

  const colorClass = currentTheme;
  const secondaryColorClass = currentTheme.replace("primary", "secondary");

  async function signInWithGoogle() {
    setIsGoogleLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback${next ? `?next=${encodeURIComponent(next)}` : ""
            }`,
        },
      });

      if (error) {
        throw error;
      }
    } catch (error) {
      console.log(error);
      setIsGoogleLoading(false);
    }
  }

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
            onClick={() => router.push(config.buttonLink)}
          >
            {config.buttonText}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`bg-gradient-to-r from-${colorClass}-500 to-${secondaryColorClass}-500 text-${secondaryColorClass}-100 px-4 py-2 rounded-full font-semibold text-sm shadow-sm hover:shadow-md transition-shadow blue-primart`}
            onClick={() => {
              if (isAuthenticated) {
                router.push("/rooms");
              } else {
                signInWithGoogle();
              }
            }}
            disabled={isGoogleLoading}
          >
            {isAuthenticated ? "Rooms" : "Login"}
          </motion.button>

          {isAuthenticated && (
            <div className="relative">
              <button
                onClick={() => setShowLogout(!showLogout)}
                className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center overflow-hidden"
              >
                <img
                  src="https://randomuser.me/api/portraits/men/1.jpg"
                  alt="User"
                  className="w-full h-full object-cover"
                />
              </button>

              {showLogout && (
                <div className="absolute right-0 mt-2 w-32 bg-white border rounded-lg shadow-lg">
                  <button
                    // onClick={onLogout}
                    className="w-full px-4 py-2 text-left text-red-600 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.header>
  );
};
