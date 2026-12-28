
import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProjectDetails from "./pages/ProjectDetails";
import ScrollToTop from "./components/ScrollToTop";
import Footer from "./components/Footer";

function App() {

  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "app dark-mode" : "app"}>

      <BrowserRouter basename="/zainab-s-portfoliot">

        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <ScrollToTop />

        <Routes>

          <Route
            path="/"
            element={<Home darkMode={darkMode} />}
          />

          <Route
            path="/project/:id"
            element={<ProjectDetails darkMode={darkMode} />}
          />

        </Routes>
        <Footer />
      </BrowserRouter>

    </div>
  );
}

export default App;
