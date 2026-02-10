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
const LiturgiaDiaria = lazy(() => import("./pages/liturgia/LiturgiaDiaria"));
const Procissoes = lazy(() => import("./pages/liturgia/Procissoes"));

// Lazy load - Sacramentos pages
const PedidoBatismo = lazy(() => import("./pages/sacramentos/PedidoBatismo"));
const PedidoCasamento = lazy(() => import("./pages/sacramentos/PedidoCasamento"));
const OutrosSacramentos = lazy(() => import("./pages/sacramentos/OutrosSacramentos"));

// Lazy load - Public pages (placeholder/coming soon)
const Irmandade = lazy(() => import("./pages/paroquia/Irmandade"));
const Homilias = lazy(() => import("./pages/Homilias"));
const Catequese = lazy(() => import("./pages/Catequese"));
const Eventos = lazy(() => import("./pages/comunidade/Eventos"));
const Grupos = lazy(() => import("./pages/comunidade/Grupos"));
const CentroSocial = lazy(() => import("./pages/comunidade/CentroSocial"));
const GaleriaComunidade = lazy(() => import("./pages/comunidade/GaleriaComunidade"));
const Contacto = lazy(() => import("./pages/Contacto"));
const AvisosPage = lazy(() => import("./pages/Avisos"));
const Privacidade = lazy(() => import("./pages/Privacidade"));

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

// Lazy load - Admin Mensagens
const MensagensLista = lazy(() => import("./pages/admin/mensagens/MensagensLista"));
const MensagemDetalhe = lazy(() => import("./pages/admin/mensagens/MensagemDetalhe"));

// Lazy load - Admin Avisos
const AvisosLista = lazy(() => import("./pages/admin/avisos/AvisosLista"));
const AvisoNovo = lazy(() => import("./pages/admin/avisos/AvisoNovo"));
const AvisoEditar = lazy(() => import("./pages/admin/avisos/AvisoEditar"));

// Lazy load - Admin Eventos
const EventosLista = lazy(() => import("./pages/admin/eventos/EventosLista"));
const EventoNovo = lazy(() => import("./pages/admin/eventos/EventoNovo"));
const EventoEditar = lazy(() => import("./pages/admin/eventos/EventoEditar"));

// Lazy load - Admin Horarios
const HorariosLista = lazy(() => import("./pages/admin/horarios/HorariosLista"));

// Lazy load - Admin Utilizadores & Settings
const UtilizadoresLista = lazy(() => import("./pages/admin/utilizadores/UtilizadoresLista"));
const AdminPerfil = lazy(() => import("./pages/admin/Perfil"));
const AdminConfiguracoes = lazy(() => import("./pages/admin/Configuracoes"));
const HorarioNovo = lazy(() => import("./pages/admin/horarios/HorarioNovo"));
const HorarioEditar = lazy(() => import("./pages/admin/horarios/HorarioEditar"));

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
    <BrowserRouter>
      <TooltipProvider>
        <AuthProvider>
          <Toaster />
          <Sonner />
          <Routes>
            {/* Public Site Routes - Index eager loaded */}
            <Route element={<Layout><Index /></Layout>} path="/" />
            
            {/* Paróquia - Lazy loaded */}
            <Route path="/paroquia/historia" element={<Layout><LazyPage><Historia /></LazyPage></Layout>} />
            <Route path="/paroquia/templos" element={<Layout><LazyPage><Templos /></LazyPage></Layout>} />
            <Route path="/paroquia/paroco" element={<Layout><LazyPage><Paroco /></LazyPage></Layout>} />
            <Route path="/paroquia/galeria" element={<Layout><LazyPage><Galeria /></LazyPage></Layout>} />
            <Route path="/paroquia/irmandade" element={<Layout><LazyPage><Irmandade /></LazyPage></Layout>} />
            
            {/* Liturgia - Lazy loaded */}
            <Route path="/liturgia/horarios" element={<Layout><LazyPage><Horarios /></LazyPage></Layout>} />
            <Route path="/liturgia/diaria" element={<Layout><LazyPage><LiturgiaDiaria /></LazyPage></Layout>} />
            <Route path="/liturgia/procissoes" element={<Layout><LazyPage><Procissoes /></LazyPage></Layout>} />

            {/* Sacramentos - Lazy loaded */}
            <Route path="/sacramentos/batismo" element={<Layout><LazyPage><PedidoBatismo /></LazyPage></Layout>} />
            <Route path="/sacramentos/casamento" element={<Layout><LazyPage><PedidoCasamento /></LazyPage></Layout>} />
            <Route path="/sacramentos/outros" element={<Layout><LazyPage><OutrosSacramentos /></LazyPage></Layout>} />

            {/* Public pages */}
            <Route path="/homilias" element={<Layout><LazyPage><Homilias /></LazyPage></Layout>} />
            <Route path="/catequese" element={<Layout><LazyPage><Catequese /></LazyPage></Layout>} />
            <Route path="/comunidade/eventos" element={<Layout><LazyPage><Eventos /></LazyPage></Layout>} />
            <Route path="/comunidade/grupos" element={<Layout><LazyPage><Grupos /></LazyPage></Layout>} />
            <Route path="/comunidade/centro-social" element={<Layout><LazyPage><CentroSocial /></LazyPage></Layout>} />
            <Route path="/comunidade/galeria" element={<Layout><LazyPage><GaleriaComunidade /></LazyPage></Layout>} />
            <Route path="/contacto" element={<Layout><LazyPage><Contacto /></LazyPage></Layout>} />
            <Route path="/avisos" element={<Layout><LazyPage><AvisosPage /></LazyPage></Layout>} />
            <Route path="/privacidade" element={<Layout><LazyPage><Privacidade /></LazyPage></Layout>} />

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
              {/* Mensagens */}
              <Route path="mensagens" element={<LazyAdminPage><MensagensLista /></LazyAdminPage>} />
              <Route path="mensagens/:id" element={<LazyAdminPage><MensagemDetalhe /></LazyAdminPage>} />
              {/* Avisos */}
              <Route path="avisos" element={<LazyAdminPage><AvisosLista /></LazyAdminPage>} />
              <Route path="avisos/novo" element={<LazyAdminPage><AvisoNovo /></LazyAdminPage>} />
              <Route path="avisos/:id" element={<LazyAdminPage><AvisoEditar /></LazyAdminPage>} />
              {/* Eventos */}
              <Route path="eventos" element={<LazyAdminPage><EventosLista /></LazyAdminPage>} />
              <Route path="eventos/novo" element={<LazyAdminPage><EventoNovo /></LazyAdminPage>} />
              <Route path="eventos/:id" element={<LazyAdminPage><EventoEditar /></LazyAdminPage>} />
              {/* Horários */}
              <Route path="horarios" element={<LazyAdminPage><HorariosLista /></LazyAdminPage>} />
              <Route path="horarios/novo" element={<LazyAdminPage><HorarioNovo /></LazyAdminPage>} />
              <Route path="horarios/:id" element={<LazyAdminPage><HorarioEditar /></LazyAdminPage>} />
              {/* Utilizadores */}
              <Route path="utilizadores" element={<LazyAdminPage><UtilizadoresLista /></LazyAdminPage>} />
              <Route path="configuracoes" element={<LazyAdminPage><AdminConfiguracoes /></LazyAdminPage>} />
              <Route path="perfil" element={<LazyAdminPage><AdminPerfil /></LazyAdminPage>} />
            </Route>
            
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </TooltipProvider>
    </BrowserRouter>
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
