import { BarLoader } from "react-spinners";

const LoadingScreen = ({ loading }: { loading: boolean }) => {
  if (!loading) {
    return null;
  }
  return (
    <div className="fixed inset-0 flex items-center justify-center backdrop-blur-md bg-black/30 z-50">
      <BarLoader color="#ffffff" height={6} width={150} />
    </div>
  );
};

export default LoadingScreen;
