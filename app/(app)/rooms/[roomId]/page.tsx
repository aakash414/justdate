"use client";
import Profile from "@/components/Profile";
import React, { useState } from "react";
import ScrollTrigger from 'gsap/ScrollTrigger';
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

export default function Match() {
  const profiles = [
    { name: "John Doe", age: 25 },
    { name: "Jane Doe", age: 30 },
    { name: "Alex Smith", age: 28 },
    { name: "Emily Davis", age: 24 },
    { name: "Chris Johnson", age: 32 },
    { name: "Sophia Brown", age: 26 },
    { name: "Sophia Brown", age: 26 },
  ];

  const [isSwiping, setIsSwiping] = useState(false);

  React.useEffect(() => {
    let touchStartY = 0;
    let touchEndY = 0;

    const throttleTouchMove = (e: TouchEvent) => {
      if (isSwiping) return;
      e.preventDefault();

      touchEndY = e.touches[0].clientY;

      if (touchStartY === 0) {
        touchStartY = touchEndY;
        return;
      }

      const deltaY = touchEndY - touchStartY;

      if (Math.abs(deltaY) > 30) {
        setIsSwiping(true);

        if (deltaY < 0) {
          window.scrollBy({
            top: window.innerHeight,
            behavior: "smooth",
          });
        } 
        else {
          window.scrollBy({
            top: -window.innerHeight,
            behavior: "smooth",
          });
        }

        setTimeout(() => {
          setIsSwiping(false);
        }, 1000);
      }
    };

    window.addEventListener('touchmove', throttleTouchMove, { passive: false });

    const profileElements = document.querySelectorAll(".profile");

    profileElements.forEach((profileElement) => {
      const pinTrigger = ScrollTrigger.create({
        trigger: profileElement,
        start: "top top",
        end: "bottom top",
        snap: {
          snapTo: 1,
          duration: { min: 0.2, max: 0.3 },
          delay: 0,
          ease: "power4.out",
        },
        onUpdate: (self) => {
          const scale = 1 - (self.progress * 0.2);
          gsap.to(profileElement, {
            scale: scale,
            ease: "power1.inOut",
            duration: 0.2
          });
        }
      });

      return () => pinTrigger.kill();
    });

    return () => {
      window.removeEventListener('touchmove', throttleTouchMove);
    };
  }, [isSwiping]);

  return (
    <div className="bg-black">
      {profiles.map((profile, index) => (
        <div className="profile rounded-xl overflow-hidden" key={index}>
          <Profile />
        </div>
      ))}
    </div>
  );
}
