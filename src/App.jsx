import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import OfflineGame from "./pages/OfflineGame";
import OfflineGameWrapper from "./components/OfflineGameWrapper";
import OfflineGameForm from "./pages/OfflineGameForm";
import OnlineGameMenu from "./pages/OnlineGameMenu";
import OnlineGameWaiting from "./pages/OnlineGameWaiting";
import OnlineGameJoinRoom from "./pages/OnlineGameJoinRoom";
import ProtectRoutes from "./components/ProtectRoutes";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import { Toaster } from "react-hot-toast";
import OnlineGameRoutes from "./components/OnlineGameRoutes";
import OnlineGame from "./pages/OnlineGame";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-linear-to-br from-indigo-900 via-purple-900 to-pink-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="offline" element={<OfflineGameWrapper />}>
            <Route index element={<OfflineGameForm />} />
            <Route path="setup" element={<OfflineGameForm />} />
            <Route path="play" element={<OfflineGame />} />
          </Route>
          <Route element={<ProtectRoutes />}>
            <Route path="online" element={<OnlineGameRoutes />}>
              <Route index element={<OnlineGameMenu />} />
              <Route path="menu" element={<OnlineGameMenu />} />
              <Route path="join-room" element={<OnlineGameJoinRoom />} />
              <Route path="waiting">
                <Route index element={<OnlineGameWaiting />} />
                <Route path=":roomId" element={<OnlineGameWaiting />} />
              </Route>
              <Route path="game/:roomId" element={<OnlineGame />} />
            </Route>
          </Route>
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />
        </Routes>
        <Toaster />
      </div>
    </Router>
  );
}

export default App;
