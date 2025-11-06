import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx"; // be explicit
import "./styles/main.css";

console.log("App:", App); // should log a function/component, not undefined

const container = document.getElementById("root");
const root = createRoot(container);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
