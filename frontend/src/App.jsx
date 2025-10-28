import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainPage from "./pages/MainPage";
import GuidePage from "./pages/GuidePage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import Inventory from "./pages/admin/Inventory";
import Sales from "./pages/admin/Sales";
import Statistics from "./pages/admin/Statistics";
import AIAnalysis from "./pages/admin/AIAnalysis";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/guide" element={<GuidePage />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/inventory" element={<Inventory />} />
        <Route path="/admin/sales" element={<Sales />} />
        <Route path="/admin/statistics" element={<Statistics />} />
        <Route path="/admin/ai-analysis" element={<AIAnalysis />} />
      </Routes>
    </Router>
  );
}

export default App;
