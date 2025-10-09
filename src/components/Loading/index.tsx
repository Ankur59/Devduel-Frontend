import { PropagateLoader } from "react-spinners";

const LoadingScreen = ({ loading }: { loading: boolean }) => {
  if (!loading) {
    return null;
  }
  return (
    <div className="fixed inset-0 flex items-center justify-center backdrop-blur-md bg-black/30 z-50">
      <PropagateLoader color="#ffffff" size={16} />
    </div>
  );
};

export default LoadingScreen;
