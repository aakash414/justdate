"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Logo } from "@/components/ui/Logo";
import { useTheme } from "@/lib/ThemeContext";
import { useGetAuthenticatedUser } from "@/hooks/user-hook";
import { useState } from "react";
import useSupabaseBrowser from "@/utils/supabase/browser-client";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { CircleUser, Loader, LogOut } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "sonner";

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
  const { data: userDetails, isLoading: isUserDetailsLoading } =
    useGetAuthenticatedUser();
  console.log({ userDetails });
  const isAuthenticated = userDetails?.session;
  const router = useRouter();
  const [isGoogleLoading, setIsGoogleLoading] = useState<boolean>(false);
  const supabase = useSupabaseBrowser();
  const searchParams = useSearchParams();
  const next = searchParams.get("next");
  const { currentTheme } = useTheme();
  const themeKey = currentTheme as keyof typeof navConfig;
  const config = navConfig[themeKey];

  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const colorClass = currentTheme;
  const secondaryColorClass = currentTheme.replace("primary", "secondary");

  async function signInWithGoogle() {
    setIsGoogleLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback${
            next ? `?next=${encodeURIComponent(next)}` : ""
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

  const handleSignOut = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      await supabase.auth.signOut();
      router.push("/");
      window.location.reload();
    } catch (error) {
      toast.error("Error signing out");
      console.log(error);
    } finally {
      setIsLoggingOut(false);
    }
  };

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
            <Popover>
              {isUserDetailsLoading ? (
                <Avatar className={"animate-pulse"}>
                  <AvatarFallback>
                    <CircleUser />
                  </AvatarFallback>
                </Avatar>
              ) : (
                <PopoverTrigger asChild className={"cursor-pointer"}>
                  <Avatar>
                    <AvatarImage
                      src={
                        userDetails?.session?.user.user_metadata.avatar_url ||
                        ""
                      }
                      alt="@shadcn"
                    />
                    <AvatarFallback>
                      <CircleUser />
                    </AvatarFallback>
                  </Avatar>
                </PopoverTrigger>
              )}
              <PopoverContent className="flex flex-col gap-2 pbg-gray-50 shadow">
                <div
                  className="flex flex-col p-2"
                  onClick={() => {
                    router.push("/profile");
                  }}
                >
                  <span className="text-sm text-gray-500">
                    {userDetails?.session?.user.email}
                  </span>
                </div>
                <Separator />
                <div className="flex flex-col ">
                  <button
                    onClick={handleSignOut}
                    className="flex justify-center items-center hover:bg-red-300 transition ease-in-out hover:cursor-pointer p-2"
                  >
                    {isLoggingOut ? (
                      <Loader className={"animate-spin"} />
                    ) : (
                      <>
                        <LogOut />
                        <span className="ml-2">Sign Out</span>
                      </>
                    )}
                  </button>
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>
      </div>
    </motion.header>
  );
};
