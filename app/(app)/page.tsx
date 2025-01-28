"use client";

import Features from "@/components/landing/Features";
import Footer from "@/components/landing/Footer";
import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import { MainNav } from "@/components/landing/main-nav";

export default function Home() {
  // const supabase = useSupabaseBrowser();
  //
  // useEffect(() => {
  //   // console.log(addUserToRoom(supabase, {inviteCode: "ROOM456"}))
  //   getAllRoomsForCurrentUser(supabase);
  // }, []);

  return (
    <main className="min-h-screen bg-white">
      <MainNav />
      <Hero />
      <Features />
      <HowItWorks />
      <Footer />
    </main>
  );}
