import { useState } from "react";
import { Outlet } from "react-router-dom";

const OfflineGameWrapper = () => {
  const [player1Name, setPlayer1Name] = useState("");
  const [player2Name, setPlayer2Name] = useState("");

  return (
    <Outlet
      context={{ player1Name, setPlayer1Name, player2Name, setPlayer2Name }}
    />
  );
};

export default OfflineGameWrapper;
