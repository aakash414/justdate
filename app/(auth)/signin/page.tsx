"use client";
import useSupabaseBrowser from "@/utils/supabase/browser-client";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

const Page = () => {
  const supabase = useSupabaseBrowser();
  const searchParams = useSearchParams();
  const next = searchParams.get("next");

  async function signInWithGoogle() {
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
    }
  }

  useEffect(() => {
    signInWithGoogle();
  }, []);

  return null;
};

export default Page;
