import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "@/components/layout";
import { AuthProvider } from "@/contexts/AuthContext";
import { AdminLayout, ProtectedRoute } from "@/components/admin";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Paróquia
import Historia from "./pages/paroquia/Historia";
import Templos from "./pages/paroquia/Templos";
import Paroco from "./pages/paroquia/Paroco";
import Galeria from "./pages/paroquia/Galeria";

// Liturgia
import Horarios from "./pages/liturgia/Horarios";

// Admin
import AdminLogin from "./pages/admin/Login";
import AdminDashboard from "./pages/admin/Dashboard";
import { HomiliasLista, HomiliaNova, HomiliaEditar } from "./pages/admin/homilias";
import { PedidosLista, PedidoDetalhe } from "./pages/admin/pedidos";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public Site Routes */}
            <Route element={<Layout><Index /></Layout>} path="/" />
            
            {/* Paróquia */}
            <Route path="/paroquia/historia" element={<Layout><Historia /></Layout>} />
            <Route path="/paroquia/templos" element={<Layout><Templos /></Layout>} />
            <Route path="/paroquia/paroco" element={<Layout><Paroco /></Layout>} />
            <Route path="/paroquia/galeria" element={<Layout><Galeria /></Layout>} />
            
            {/* Liturgia */}
            <Route path="/liturgia/horarios" element={<Layout><Horarios /></Layout>} />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<AdminDashboard />} />
              {/* Homilias */}
              <Route path="homilias" element={<HomiliasLista />} />
              <Route path="homilias/nova" element={<HomiliaNova />} />
              <Route path="homilias/:id" element={<HomiliaEditar />} />
              {/* Pedidos */}
              <Route path="pedidos" element={<PedidosLista />} />
              <Route path="pedidos/:id" element={<PedidoDetalhe />} />
              {/* Placeholder routes */}
              <Route path="avisos" element={<PlaceholderPage title="Avisos" />} />
              <Route path="eventos" element={<PlaceholderPage title="Eventos" />} />
              <Route path="horarios" element={<PlaceholderPage title="Horários de Missas" />} />
              <Route path="configuracoes" element={<PlaceholderPage title="Definições" />} />
              <Route path="perfil" element={<PlaceholderPage title="Perfil" />} />
            </Route>
            
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

// Temporary placeholder component
function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <h1 className="font-serif text-2xl font-semibold text-foreground">{title}</h1>
      <p className="mt-2 text-muted-foreground">Esta página será implementada em breve.</p>
    </div>
  );
}

export default App;
