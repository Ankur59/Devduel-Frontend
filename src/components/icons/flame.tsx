import { Flame } from "lucide-react";
import { useId } from "react";

type FlameIconProps = {
  size?: number;
  active?: boolean; // streak > 0
  className?: string;
};

const FlameIcon = ({
  size = 24,
  active = false,
  className,
}: FlameIconProps) => {
  const id = useId();

  if (!active) {
    // Inactive (streak = 0)
    return (
      <Flame
        size={size}
        stroke="#9ca3af" // gray-400
        fill="none"
        className={className}
      />
    );
  }

  // Active (streak > 0)
  return (
    <>
      <svg width="0" height="0" aria-hidden>
        <defs>
          <linearGradient id={id} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#facc15" />
            <stop offset="50%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
        </defs>
      </svg>

      <Flame
        size={size}
        fill={`url(#${id})`}
        stroke={`url(#${id})`}
        className={className}
      />
    </>
  );
};

export default FlameIcon;
