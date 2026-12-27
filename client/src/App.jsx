import { useState } from "react";
import Tickets from "./Tickets";
import Auth from "./Auth";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem("token"));

  if (!loggedIn) return <Auth onLogin={() => setLoggedIn(true)} />;

  const logout = () => {
    localStorage.clear();
    setLoggedIn(false);
  };

  return <Tickets onLogout={logout} />;
}