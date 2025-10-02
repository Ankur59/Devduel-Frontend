import React from "react";

interface FeatureCardProps {
  title: string;
  description: string;
  buttonLabel: string;
  onButtonClick?: () => void;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  title,
  description,
  buttonLabel,
  onButtonClick,
}) => (
  <div className="w-full max-w-sm bg-[#161718] border border-[#565656] rounded-lg shadow-md p-6 flex flex-col items-start gap-4 transition-colors duration-200 dark:bg-gray-900 dark:border-gray-700">
    <h3 className="text-lg font-semibold text-gray-100">{title}</h3>
    <p className="text-sm text-gray-400">{description}</p>
    <button
      className="mt-2 px-4 py-2 bg-[#313131] text-gray-200 rounded-xl hover:bg-gray-700 transition-colors cursor-pointer duration-150 text-sm"
      onClick={onButtonClick}
    >
      {buttonLabel}
    </button>
  </div>
);

export default FeatureCard;
