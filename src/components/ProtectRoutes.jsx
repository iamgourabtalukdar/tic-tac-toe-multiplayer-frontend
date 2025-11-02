import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router";
import axiosInstance from "../services/axios";

const ProtectRoutes = () => {
  const [authStatus, setAuthStatus] = useState(null); // null = loading, true/false = result
  const [authUserData, setAuthUserData] = useState({}); // null = loading, true/false = result

  useEffect(() => {
    axiosInstance
      .post("/auth/verify-token")
      .then(({ data }) => {
        setAuthUserData(data.data.user || {});
        setAuthStatus(true);
      })
      .catch((err) => {
        console.log(err);
        setAuthStatus(false);
      });
  }, []);

  if (authStatus === null) {
    return <div>Loading...</div>;
  }

  return authStatus ? (
    <Outlet context={{ user: authUserData, setUser: setAuthUserData }} />
  ) : (
    <Navigate to={`/login`} />
  );
};

export default ProtectRoutes;
