interface CircularProgressProps {
  percentage: number;
}

export const CircularProgress = ({ percentage }: CircularProgressProps) => {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <svg className="w-full h-full -rotate-90">
      {/* Background circle */}
      <circle
        className="stroke-gray-700"
        strokeWidth="8"
        fill="transparent"
        r={radius}
        cx="50%"
        cy="50%"
      />
      {/* Progress circle */}
      <circle
        className="stroke-pink-600 transition-all duration-300 ease-in-out"
        strokeWidth="8"
        strokeLinecap="round"
        fill="transparent"
        r={radius}
        cx="50%"
        cy="50%"
        style={{
          strokeDasharray: circumference,
          strokeDashoffset: strokeDashoffset,
        }}
      />
    </svg>
  );
};
