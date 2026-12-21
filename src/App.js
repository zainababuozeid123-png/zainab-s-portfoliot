
import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Home from "./pages/Home";
import ProjectDetails from "./pages/ProjectDetails";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "app dark-mode" : "app"}>
      <BrowserRouter>

        <ScrollToTop />

        <Routes>
          <Route
            path="/"
            element={
              <Home
                darkMode={darkMode}
                setDarkMode={setDarkMode}
              />
            }
          />

          <Route
            path="/project/:id"
            element={<ProjectDetails 
              darkMode={darkMode}
              setDarkMode={setDarkMode}
            />}
          />
        </Routes>

      </BrowserRouter>
    </div>
  );
}

export default App;
