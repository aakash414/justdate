"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const features = [
  {
    title: "College Events",
    description: "Perfect for college fests, cultural events, and Valentine&apos;s Day specials",
    icon: "🎓",
  },
  {
    title: "Safe & Verified",
    description: "All participants are verified through their college/organization credentials",
    icon: "✓",
  },
  {
    title: "Easy Organization",
    description: "Simple tools to manage registrations, matching, and event logistics",
    icon: "🎯",
  },
  {
    title: "Custom Themes",
    description: "Customize your event with themed activities and matching algorithms",
    icon: "✨",
  },
];

const FeatureCard = ({ feature, index }: { feature: typeof features[0]; index: number }) => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.05 }}
      className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
    >
      <div className="text-4xl mb-4">{feature.icon}</div>
      <h3 className="text-xl font-display font-bold text-navy-800 mb-2">
        {feature.title}
      </h3>
      <p className="text-navy-600">{feature.description}</p>
    </motion.div>
  );
};

export const Features = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-secondary-50 via-white to-primary-50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-navy-900 mb-4">
            Host Your Perfect Valentine&apos;s Event
          </h2>
          <p className="text-lg text-navy-600 max-w-2xl mx-auto">
            Everything you need to create memorable dating events for your college or organization
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>

        {/* Valentine&apos;s Day Special */}

      </div>
    </section>
  );
};

export default Features;
