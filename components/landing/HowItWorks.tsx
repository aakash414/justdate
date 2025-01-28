"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import { useTheme } from "@/lib/ThemeContext";
import { cn } from "@/lib/utils";

const steps = [
  {
    title: "Organizers Set Up Event Rooms",
    description: "Create a room for your event and upload attendee details—ready to spark connections.",
    image: "/assets/Illustration1.png"
  },
  {
    title: "Attendees Swipe Through Profiles",
    description: "Guests log in, explore profiles, and swipe to express interest.",
    image: "/assets/Illustration2.png"
  },
  {
    title: "Mutual Matches Unlock Chat",
    description: "When two people swipe right, a chat opens instantly for them to connect and plan their next move.",
    image: "/assets/Illustration3.png"
  },
  {
    title: "Let the Dating Begin!",
    description: "Watch as connections bloom and meaningful relationships form at your event. It's time to create lasting memories!",
    isFinal: true
  }
];

const StepCard = ({ step, index }: { step: typeof steps[0]; index: number }) => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const { currentTheme } = useTheme();

  if ('isFinal' in step) {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: index * 0.2 }}
        className="relative flex flex-col items-center text-center max-w-2xl mx-auto"
      >
        {/* Background decoration */}
        <div className="absolute inset-0 -m-8">
          <div className={cn(
            "absolute inset-0 rounded-3xl",
            `bg-gradient-to-b from-${currentTheme}-primary-50/50 via-transparent to-${currentTheme}-primary-50/50`
          )} />
          <div className={cn(
            "absolute inset-0",
            `bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_75%)]`,
            `from-${currentTheme}-primary-100/40`
          )} />
          <div className="absolute inset-0 backdrop-blur-[2px]" />
        </div>

        {/* Content wrapper with padding */}
        <div className="relative z-10 p-8 rounded-2xl">
          {/* Decorative elements */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className={cn(
              "w-16 h-16 rounded-full flex items-center justify-center relative overflow-hidden group",
              `bg-${currentTheme}-primary-100`,
              `shadow-lg shadow-${currentTheme}-primary-100/50`
            )}>
              <motion.div
                initial={{ scale: 1 }}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className={`w-8 h-8 text-${currentTheme}-primary-600`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-full h-full"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </motion.div>
              <motion.div
                initial={{ scale: 1, opacity: 0 }}
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0, 1, 0]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className={cn(
                  "absolute inset-0 rounded-full",
                  `bg-${currentTheme}-primary-100`
                )}
              />
            </div>
          </div>

          {/* Content */}
          <div className="pt-8">
            <h3 className={cn(
              "text-3xl font-display font-bold mb-4",
              `text-${currentTheme}-primary-800`
            )}>
              {step.title}
            </h3>
            <p className={cn(
              "text-lg",
              `text-${currentTheme}-primary-600`
            )}>
              {step.description}
            </p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      className={cn(
        "relative flex flex-col md:items-center gap-8 md:gap-12",
        index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
      )}
    >
      {/* Step Number */}
      <div className={cn(
        "hidden md:flex items-center justify-center w-12 h-12 rounded-full text-white font-bold text-xl shrink-0",
        `bg-${currentTheme}-primary-500`
      )}>
        {index + 1}
      </div>

      {/* Content */}
      <div className="flex-1">
        <h3 className={cn(
          "text-2xl font-display font-bold mb-3",
          `text-${currentTheme}-primary-800`
        )}>
          {step.title}
        </h3>
        <p className={cn(
          "text-lg",
          `text-${currentTheme}-primary-600`
        )}>
          {step.description}
        </p>
      </div>

      {/* Image */}
      {'image' in step && (
        <div className="flex-1 relative">
          <div className="aspect-square relative">
            <Image
              src={step.image}
              alt={step.title}
              layout="fill"
              objectFit="contain"
              className="drop-shadow-lg"
            />
          </div>
        </div>
      )}

      {/* Connecting Line */}
      {index < steps.length - 1 && (
        <div className={cn(
          "absolute left-6 top-full h-16 w-0.5 hidden md:block",
          `bg-${currentTheme}-primary-200`
        )} />
      )}
    </motion.div>
  );
};

export const HowItWorks = () => {
  const { currentTheme } = useTheme();

  return (
    <section className={cn(
      "py-24",
      `bg-gradient-to-br from-${currentTheme}-primary-50 via-white to-${currentTheme}-primary-100`
    )}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className={cn(
            "text-4xl font-display font-bold mb-4",
            `text-${currentTheme}-primary-800`
          )}>
            How It Works
          </h2>
          <p className={cn(
            "text-xl max-w-2xl mx-auto",
            `text-${currentTheme}-primary-600`
          )}>
            Our platform makes meaningful connections happen through a simple yet powerful process.
          </p>
        </div>

        <div className="space-y-16 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <StepCard key={step.title} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
