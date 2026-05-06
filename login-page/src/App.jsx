import { useState } from "react";
import Login from "./Login";
import Welcome from "./Welcome";

function App() {
  const [showWelcome, setShowWelcome] = useState(false);

  return showWelcome ? (
    <Welcome email="guest@example.com" onLogout={() => setShowWelcome(false)} />
  ) : (
    <Login onLogin={() => setShowWelcome(true)} />
  );
}

export default App;
