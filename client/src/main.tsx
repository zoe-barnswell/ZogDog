import React from "react";
import ReactDOM from "react-dom/client";
import "maplibre-gl/dist/maplibre-gl.css";
import "./styles/global.css";
import App from "./App";
import DesignSystemPage from "./DesignSystemPage";

const currentUrl = new URL(window.location.href);
const showDesignSystem =
  currentUrl.pathname === "/design-system" || currentUrl.searchParams.get("view") === "design-system";
const RootComponent = showDesignSystem ? DesignSystemPage : App;

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <RootComponent />
  </React.StrictMode>
);
