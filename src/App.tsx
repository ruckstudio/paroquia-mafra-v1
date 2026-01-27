import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "@/components/layout";
import { AuthProvider } from "@/contexts/AuthContext";
import { AdminLayout, ProtectedRoute } from "@/components/admin";
import { PageLoading, AdminPageLoading } from "@/components/ui/page-loading";

// Eager load - critical path
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Lazy load - Paróquia pages
const Historia = lazy(() => import("./pages/paroquia/Historia"));
const Templos = lazy(() => import("./pages/paroquia/Templos"));
const Paroco = lazy(() => import("./pages/paroquia/Paroco"));
const Galeria = lazy(() => import("./pages/paroquia/Galeria"));

// Lazy load - Liturgia pages
const Horarios = lazy(() => import("./pages/liturgia/Horarios"));

// Lazy load - Sacramentos pages
const PedidoBatismo = lazy(() => import("./pages/sacramentos/PedidoBatismo"));
const PedidoCasamento = lazy(() => import("./pages/sacramentos/PedidoCasamento"));

// Lazy load - Admin pages
const AdminLogin = lazy(() => import("./pages/admin/Login"));
const AdminDashboard = lazy(() => import("./pages/admin/Dashboard"));

// Lazy load - Admin Homilias
const HomiliasLista = lazy(() => import("./pages/admin/homilias/HomiliasLista"));
const HomiliaNova = lazy(() => import("./pages/admin/homilias/HomiliaNova"));
const HomiliaEditar = lazy(() => import("./pages/admin/homilias/HomiliaEditar"));

// Lazy load - Admin Pedidos
const PedidosLista = lazy(() => import("./pages/admin/pedidos/PedidosLista"));
const PedidoDetalhe = lazy(() => import("./pages/admin/pedidos/PedidoDetalhe"));

// Lazy load - Admin Avisos
const AvisosLista = lazy(() => import("./pages/admin/avisos/AvisosLista"));
const AvisoNovo = lazy(() => import("./pages/admin/avisos/AvisoNovo"));
const AvisoEditar = lazy(() => import("./pages/admin/avisos/AvisoEditar"));

const queryClient = new QueryClient();

// Wrapper for public pages with Suspense
function LazyPage({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageLoading />}>{children}</Suspense>;
}

// Wrapper for admin pages with Suspense
function LazyAdminPage({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<AdminPageLoading />}>{children}</Suspense>;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public Site Routes - Index eager loaded */}
            <Route element={<Layout><Index /></Layout>} path="/" />
            
            {/* Paróquia - Lazy loaded */}
            <Route path="/paroquia/historia" element={<Layout><LazyPage><Historia /></LazyPage></Layout>} />
            <Route path="/paroquia/templos" element={<Layout><LazyPage><Templos /></LazyPage></Layout>} />
            <Route path="/paroquia/paroco" element={<Layout><LazyPage><Paroco /></LazyPage></Layout>} />
            <Route path="/paroquia/galeria" element={<Layout><LazyPage><Galeria /></LazyPage></Layout>} />
            
            {/* Liturgia - Lazy loaded */}
            <Route path="/liturgia/horarios" element={<Layout><LazyPage><Horarios /></LazyPage></Layout>} />

            {/* Sacramentos - Lazy loaded */}
            <Route path="/sacramentos/batismo" element={<Layout><LazyPage><PedidoBatismo /></LazyPage></Layout>} />
            <Route path="/sacramentos/casamento" element={<Layout><LazyPage><PedidoCasamento /></LazyPage></Layout>} />

            {/* Admin Login - Lazy loaded */}
            <Route path="/admin/login" element={<LazyPage><AdminLogin /></LazyPage>} />
            
            {/* Admin Routes - Lazy loaded */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<LazyAdminPage><AdminDashboard /></LazyAdminPage>} />
              {/* Homilias */}
              <Route path="homilias" element={<LazyAdminPage><HomiliasLista /></LazyAdminPage>} />
              <Route path="homilias/nova" element={<LazyAdminPage><HomiliaNova /></LazyAdminPage>} />
              <Route path="homilias/:id" element={<LazyAdminPage><HomiliaEditar /></LazyAdminPage>} />
              {/* Pedidos */}
              <Route path="pedidos" element={<LazyAdminPage><PedidosLista /></LazyAdminPage>} />
              <Route path="pedidos/:id" element={<LazyAdminPage><PedidoDetalhe /></LazyAdminPage>} />
              {/* Avisos */}
              <Route path="avisos" element={<LazyAdminPage><AvisosLista /></LazyAdminPage>} />
              <Route path="avisos/novo" element={<LazyAdminPage><AvisoNovo /></LazyAdminPage>} />
              <Route path="avisos/:id" element={<LazyAdminPage><AvisoEditar /></LazyAdminPage>} />
              {/* Placeholder routes */}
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
