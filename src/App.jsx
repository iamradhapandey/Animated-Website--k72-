import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Project from "./pages/Project";
import Agency from "./pages/Agency";
const App = () => {
  return (
    <div className="text-9xl text-white ">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project" element={<Project />} />
        <Route path="/agency" element={<Agency />} />
        </Routes>
    </div>
  );
};

export default App;
