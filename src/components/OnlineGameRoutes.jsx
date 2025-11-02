import { useEffect } from "react";
import { Outlet, useOutletContext } from "react-router";
import { socket } from "../services/socket";

const OnlineGameRoutes = () => {
  const { user, setUser } = useOutletContext();
  useEffect(() => {
    const onConnect = () => {
      console.log("Socket connected.");
    };

    socket.on("connect", onConnect);
    socket.connect();

    return () => {
      console.log("Cleaning up and disconnecting...");
      socket.off("connect", onConnect);
      // Disconnect the socket
      socket.disconnect();
    };
  }, [socket]);

  return <Outlet context={{ socket, user, setUser }} />;
};

export default OnlineGameRoutes;
