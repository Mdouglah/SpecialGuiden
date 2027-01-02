import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import NorvayBar from "./NorvayBar.jsx";

// Efter en ny publicering finns de gamla filerna inte kvar. Ladda då om sidan en gång.
window.addEventListener("vite:preloadError", (e) => {
  try { if (Date.now() - Number(sessionStorage.getItem("sg-omladdad") || 0) < 10000) return; sessionStorage.setItem("sg-omladdad", Date.now()); } catch { return; }
  e.preventDefault(); window.location.reload();
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <NorvayBar />
    <App />
  </React.StrictMode>
);
