import { lineSpinner } from "ldrs";
lineSpinner.register();

// Default values shown

const LoadingScreen = ({ loading }: { loading: boolean }) => {
  if (!loading) {
    return null;
  }
  return (
    <div className="fixed inset-0 flex items-center flex-col justify-center backdrop-blur-md bg-black/30 z-50">
      <l-line-spinner
        size="40"
        stroke="3"
        speed="1"
        color="oklch(82.66% 0.154 79.34)"
      ></l-line-spinner>
    </div>
  );
};

export default LoadingScreen;
