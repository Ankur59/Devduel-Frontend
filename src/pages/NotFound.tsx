import { NavLink } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="w-screen h-screen flex items-center justify-center">
      <div className="section">
        <h1 className="error">404</h1>
        <div className="page">
          Ooops!!! The page you are looking for is not found
        </div>
        <NavLink to={"/Dashboard"} replace className="back-home">
          Back to home
        </NavLink>
      </div>
    </div>
  );
};

export default NotFound;
