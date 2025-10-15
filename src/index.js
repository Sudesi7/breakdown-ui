import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App"; // ✅ works for App.jsx too
import './styles/index.css';


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
