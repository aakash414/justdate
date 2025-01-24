"use client";
import Profile from "@/components/Profile";
import React from "react";
import ScrollTrigger from 'gsap/ScrollTrigger';
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

export default function Match() {
  const [profiles, setProfiles] = React.useState([
    { name: "John Doe", age: 25 },
    { name: "Jane Doe", age: 30 },
    { name: "Alex Smith", age: 28 },
    { name: "Emily Davis", age: 24 },
    { name: "Chris Johnson", age: 32 },
    { name: "Sophia Brown", age: 26 },
  ]);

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
          duration: { min: 0.3, max: 0.4 },
          delay: 0.2,
          ease: "power1.inOut",
        },
        onUpdate: (self) => {
          const scale = 1 - (self.progress * 0.5); // Decrease scale as the user scrolls down
          gsap.to(profileElement, {
            scale: scale, // Apply scaling effect
            ease: "power1.inOut",
            duration: 0.2
          });
        }
      });

      return () => pinTrigger.kill();
    });

    return () => {
      window.removeEventListener('wheel', throttleWheel);
    };
  }, []);

  return (
    <div>
      {profiles.map((profile, index) => (
        <div className="profile" key={index}>
          <Profile />
        </div>
      ))}
    </div>
  );
}
