"use client";

import { motion } from "framer-motion";
import { useTheme } from "@/lib/ThemeContext";
import { cn } from "@/lib/utils";

interface LogoProps {
  size?: number;
  text?: string;
}

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 1, bounce: 0 },
      opacity: { duration: 0.01 },
    },
  },
};

export const Logo = ({ size = 40, text }: LogoProps) => {
  const { currentTheme } = useTheme();

  const renderLogo = () => {
    switch (currentTheme) {
      case 'green':
        return (
          // Co-founder Logo - Network/Connection theme
          <>
            <motion.rect
              x="10"
              y="10"
              width="80"
              height="80"
              rx="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              variants={draw}
            />
            {/* Connected nodes representing network */}
            <motion.circle cx="35" cy="35" r="6" fill="currentColor" variants={draw} />
            <motion.circle cx="65" cy="65" r="6" fill="currentColor" variants={draw} />
            <motion.circle cx="65" cy="35" r="6" fill="currentColor" variants={draw} />
            <motion.line
              x1="35"
              y1="35"
              x2="65"
              y2="65"
              stroke="currentColor"
              strokeWidth="3"
              variants={draw}
            />
            <motion.line
              x1="65"
              y1="35"
              x2="35"
              y2="35"
              stroke="currentColor"
              strokeWidth="3"
              variants={draw}
            />
          </>
        );
      case 'blue':
        return (
          // Business Logo - Building/Growth theme
          <>
            <motion.rect
              x="10"
              y="10"
              width="80"
              height="80"
              rx="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              variants={draw}
            />
            {/* Building blocks or growth chart */}
            <motion.rect x="30" y="60" width="15" height="20" fill="currentColor" variants={draw} />
            <motion.rect x="50" y="40" width="15" height="40" fill="currentColor" variants={draw} />
            <motion.rect x="70" y="20" width="15" height="60" fill="currentColor" variants={draw} />
          </>
        );
      default:
        return (
          // Default Logo
          <motion.svg
            width={80}
            height={80}
            viewBox="0 0 100 100"
            className="text-primary-500"
            variants={draw}
          >
            <rect
              x="10"
              y="10"
              width="80"
              height="80"
              rx="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              d="M35 30v25c0 5 4 10 10 10h10"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M65 45c0-2.5-2-4.5-4.5-4.5S56 42.5 56 45c0 2.5 4.5 4.5 4.5 4.5s4.5-2 4.5-4.5z"
              fill="currentColor"
            />
          </motion.svg>
        );
    }
  };

  return (

    <div className="flex items-center gap-2">
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        initial="hidden"
        animate="visible"
        className={cn(
          "shrink-0",
          `text-${currentTheme}-primary-600`,
          `dark:text-${currentTheme}-primary-400`
        )}
      >
        {renderLogo()}
      </motion.svg>
      {text && (
        <span className={cn(
          "font-display font-bold text-xl",
          `text-${currentTheme}-primary-600`,
          `dark:text-${currentTheme}-primary-400`
        )}>
          {text}
        </span>
      )}
    </div>
  );
};

export const LogoSquare = ({ size = 100 }: { size?: number }) => {
  const { currentTheme } = useTheme();

  return (
    <div className={cn(
      "p-4 rounded-xl",
      `bg-${currentTheme}-primary-50`,
      `dark:bg-${currentTheme}-primary-900/10`
    )}>
      <Logo size={size} />
    </div>
  );
};

export default Logo;
