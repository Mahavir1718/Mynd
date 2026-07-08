import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import { HomePage } from "./modules/home/HomePage";
import { FinancePage } from "./modules/finance/FinancePage";
import { HealthPage } from "./modules/health/HealthPage";
import { VaultPage } from "./modules/vault/VaultPage";
import { TotoPage } from "./modules/toto/TotoPage";

/* Routing: one shell, five module routes. Toto is a first-class tab now,
   so it shares the shell + bottom nav with everything else. */
export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/finance" element={<FinancePage />} />
          <Route path="/toto" element={<TotoPage />} />
          <Route path="/health" element={<HealthPage />} />
          <Route path="/vault" element={<VaultPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
