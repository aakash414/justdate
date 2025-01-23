"use client";
import Profile from "@/components/Profile";
import React from "react";
import ScrollTrigger from 'gsap/ScrollTrigger';
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

export default function Match() {

  React.useEffect(() => {
    const throttleWheel = (e: WheelEvent) => {
      if (e.deltaY < 0) {
        e.preventDefault();
      }
    };

    window.addEventListener('wheel', throttleWheel, { passive: false });

    const profileElements = document.querySelectorAll(".profile");

    profileElements.forEach((profileElement, index) => {
      const pinTrigger = ScrollTrigger.create({
        trigger: profileElement,
        start: "top top",
        pin: true,
        pinSpacing: false,
        end: "bottom top",
        snap: {
          snapTo: 1,
          duration: { min: 0.2, max: 0.5 },
          delay: 0.2,
          ease: "power1.inOut",
        }
      });

      return () => pinTrigger.kill();
    });

    return () => {
      window.removeEventListener('wheel', throttleWheel);
    };
  }, []);

  return (
    <div >
    {[...Array(6)].map((_, index) => (
        <div className="profile" key={index}>
          <Profile />
        </div>
      ))}
    </div>
  );
}
