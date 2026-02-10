import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import TorturiNunti from "./pages/categorii/TorturiNunti.tsx";
import TorturiCumatrie from "./pages/categorii/TorturiCumatrie.tsx";
import TorturiLaComanda from "./pages/categorii/TorturiComanda.tsx";
import Contact from "./pages/comanda.tsx";
import Patiserie from "./pages/Patiserie.tsx";
import Index from "./pages/Index";
import Categorii from "./pages/Categorii.js";
import NotFound from "./pages/NotFound.js";
import DespreNoi from "./pages/DespreNoi.tsx";
const queryClient = new QueryClient();
import Placintaria from "./pages/Placintaria";
const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/categorii" element={<Categorii />} />
          <Route
            path="/categorii/torturi-la-comanda"
            element={<TorturiLaComanda />}
          />

          <Route
            path="/categorii/torturi-cumatrie"
            element={<TorturiCumatrie />}
          />
          <Route path="/comanda" element={<Contact />} />
          <Route path="/placintaria" element={<Placintaria />} />
          <Route path="/patiserie" element={<Patiserie />} />
          <Route path="/desprenoi" element={<DespreNoi />} />
          <Route path="/categorii/torturi-nunti" element={<TorturiNunti />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
