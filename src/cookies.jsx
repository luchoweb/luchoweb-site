import React from "react";
import ReactDOM from "react-dom/client";
import "./i18n";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CookieConsent from "./components/CookieConsent";
import CookiePolicy from "./pages/CookiePolicy";

import "@fontsource-variable/archivo/wdth.css";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Header base="/" />
    <main id="main" tabIndex={-1} className="outline-none">
      <CookiePolicy />
    </main>
    <Footer />
    <CookieConsent />
  </React.StrictMode>
);
