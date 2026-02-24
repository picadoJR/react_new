import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Props from "./layout/components/Props";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/props" element={<Props />} />
    </Routes>
  );
}

export default AppRoutes;