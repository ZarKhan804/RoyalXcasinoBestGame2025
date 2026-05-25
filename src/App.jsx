import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RoyalXCasino from "./RoyalXCasino/RoyalXCasino";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* SEO Friendly Route */}
        <Route
          path="/royal-x-casino-pakistan"
          element={<RoyalXCasino />}
        />

        {/* Default Route */}
        <Route
          path="/"
          element={<RoyalXCasino />}
        />

      </Routes>
    </BrowserRouter>
  );
};

export default App;