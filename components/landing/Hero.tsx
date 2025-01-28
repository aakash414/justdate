"use client";

import { motion } from "framer-motion";

// const floatingAnimation = {
//   initial: { y: 0 },
//   animate: {
//     y: [-10, 10, -10],
//     transition: {
//       duration: 6,
//       repeat: Infinity,
//       ease: "easeInOut",
//     },
//   },
// };

export const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-primary-50 via-secondary-50 to-navy-50">
      {/* Valentine&apos;s Day Theme Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg
          className="w-full h-full"
          viewBox="0 0 100 100"
          xmlns="http://www.w3.org/2000/svg"
        >
          <pattern
            id="hearts"
            width="10"
            height="10"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M5,3 C5,2 4,1 3,1 C1,1 0,3 0,3 C0,3 1,5 3,5 C4,5 5,4 5,3"
              fill="currentColor"
              className="text-primary-300"
            />
          </pattern>
          <rect width="100" height="100" fill="url(#hearts)" />
        </svg>
      </div>

      {/* Content */}
      <div className="container relative mx-auto px-6 py-24 flex flex-col items-center justify-center min-h-screen">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-3xl"
        >
          <div className="mb-6 text-primary-600 font-semibold">
            Launching this Valentine&apos;s Day 2025
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary-600 via-secondary-600 to-navy-600 bg-clip-text text-transparent mb-6">
            Host Magical Dating Events at Your Community
          </h1>
          <p className="text-lg md:text-xl text-navy-700 mb-8">
            Create unforgettable connections this Valentine&apos;s season. The
            perfect platform for colleges and organizations to host memorable
            dating events.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-shadow"
              onClick={() => (window.location.href = "/host")}
            >
              Host an Event
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-navy-800 px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-shadow border-2 border-navy-100"
              onClick={() => (window.location.href = "/join")}
            >
              Join Events
            </motion.button>
          </div>
        </motion.div>

        {/* Valentine&apos;s Day Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-12 text-center"
        >
          <div className="text-primary-600 font-semibold">
            Valentine&apos;s Day Launch Coming Soon
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
