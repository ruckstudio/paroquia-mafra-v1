import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "@/components/layout";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Paróquia
import Historia from "./pages/paroquia/Historia";
import Templos from "./pages/paroquia/Templos";
import Paroco from "./pages/paroquia/Paroco";
import Galeria from "./pages/paroquia/Galeria";

// Liturgia
import Horarios from "./pages/liturgia/Horarios";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Index />} />
            
            {/* Paróquia */}
            <Route path="/paroquia/historia" element={<Historia />} />
            <Route path="/paroquia/templos" element={<Templos />} />
            <Route path="/paroquia/paroco" element={<Paroco />} />
            <Route path="/paroquia/galeria" element={<Galeria />} />
            
            {/* Liturgia */}
            <Route path="/liturgia/horarios" element={<Horarios />} />
            
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
