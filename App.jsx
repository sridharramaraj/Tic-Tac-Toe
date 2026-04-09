import { useState } from "react";
import Board from "./components/Board";

function App() {
  const [isDark, setIsDark] = useState(false);

  return (
    <div className={isDark ? "app dark" : "app"}>
      <h1>🎮 Tic Tac Toe</h1>

      <button className="toggle-btn" onClick={() => setIsDark(!isDark)}>
        {isDark ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      <Board />
    </div>
  );
}

export default App;
