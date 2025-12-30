import { useState, createContext, useContext } from "react";

// 1️⃣ Create Context
const ThemeContext = createContext();

function App() {
  // 2️⃣ State lives here
  const [theme, setTheme] = useState("light");

  return (
    // 3️⃣ Provider wraps everything
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Navbar />
    </ThemeContext.Provider>
  );
}

// 4️⃣ Middle component
function Navbar() {
  return (
    <div>
      <h1>My App</h1>
      <Profile />
    </div>
  );
}

// 5️⃣ Consumer component
function Profile() {
  const { theme, setTheme } = useContext(ThemeContext);

  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  return (
    <div
      style={{
        background: theme === "light" ? "#fff" : "#333",
        color: theme === "light" ? "#000" : "#fff",
        padding: "20px",
        marginTop: "20px",
      }}
    >
      <h2>Current Theme: {theme}</h2>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
}

export default App;
