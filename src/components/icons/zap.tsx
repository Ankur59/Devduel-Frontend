import { Zap } from "lucide-react";
import { useId } from "react";

type ZapIconProps = {
  size?: number;
  active?: boolean; // currentStreak > 0
  className?: string;
};

const ZapGradient = ({
  size = 24,
  active = false,
  className,
}: ZapIconProps) => {
  const id = useId();

  if (!active) {
    // Inactive (current streak = 0)
    return (
      <Zap
        size={size}
        stroke="#9ca3af" // gray-400
        fill="none"
        className={className}
      />
    );
  }

  // Active (current streak > 0)
  return (
    <>
      <svg width="0" height="0" aria-hidden>
        <defs>
          <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" /> {/* blue */}
            <stop offset="50%" stopColor="#22c55e" /> {/* green */}
            <stop offset="100%" stopColor="#a3e635" /> {/* lime */}
          </linearGradient>
        </defs>
      </svg>

      <Zap
        size={size}
        fill={`url(#${id})`}
        stroke={`url(#${id})`}
        className={className}
      />
    </>
  );
};

export default ZapGradient;
