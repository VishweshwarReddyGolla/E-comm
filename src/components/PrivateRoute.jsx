// import { Navigate } from "react-router-dom";
// import { useLogin } from "../context/LoginContext";

// const PrivateRoute = ({ children }) => {
//   const { user } = useLogin();
//   return user ? children : <Navigate to="/login" />;
// };

// export default PrivateRoute;

import { Navigate, useLocation } from "react-router-dom";
import { useLogin } from "../context/LoginContext";

const PrivateRoute = ({ children }) => {
  const { user } = useLogin();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
};

export default PrivateRoute;
