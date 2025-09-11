import React from "react";
import Counter from "./components/Counter";       // ✅ correct path
import ThemeSwitcher from "./components/ThemeSwitcher";

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>React State Management Demo</h1>
      <Counter />
      <ThemeSwitcher />
    </div>
  );
}

export default App;
