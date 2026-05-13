import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LegacyScriptLoader } from "./components/LegacyScriptLoader";
import { PortalShell } from "./layouts/PortalShell";
import { DewiShell } from "./layouts/DewiShell";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import ServiceDetailsPage from "./pages/ServiceDetailsPage";
import PortfolioDetailsPage from "./pages/PortfolioDetailsPage";
import StarterPage from "./pages/StarterPage";

export default function App() {
  return (
    <BrowserRouter>
      <LegacyScriptLoader />
      <Routes>
        <Route element={<PortalShell />}>
          <Route index element={<HomePage />} />
          <Route path="login" element={<LoginPage />} />
        </Route>
        <Route element={<DewiShell />}>
          <Route path="service-details" element={<ServiceDetailsPage />} />
          <Route path="portfolio-details" element={<PortfolioDetailsPage />} />
          <Route path="starter-page" element={<StarterPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
