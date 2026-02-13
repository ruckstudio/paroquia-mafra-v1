import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { LiturgicalColorDemo } from "@/components/LiturgicalColorDemo";
import {
  Mic,
  FileText,
  Bell,
  Calendar,
  Plus,
  AlertTriangle,
  Clock,
  TrendingUp,
  MessageSquare,
} from "lucide-react";

interface DashboardStats {
  pedidosPendentes: number;
  homiliasMes: number;
  avisosAtivos: number;
  eventosProximos: number;
  mensagensNaoLidas: number;
}

interface PedidoUrgente {
  id: string;
  tipo: string;
  created_at: string;
  dados: { nome?: string };
}

interface AvisoExpirando {
  id: string;
  titulo: string;
  data_expiracao: string;
}

export default function Dashboard() {
  const { profile } = useAuth();
  const { t } = useTranslation("admin");
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [pedidosUrgentes, setPedidosUrgentes] = useState<PedidoUrgente[]>([]);
  const [avisosExpirando, setAvisosExpirando] = useState<AvisoExpirando[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const now = new Date();
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const in48h = new Date(now.getTime() - 48 * 60 * 60 * 1000);
      const in24h = new Date(now.getTime() + 24 * 60 * 60 * 1000);

      const [
        { count: pedidosPendentes },
        { count: homiliasMes },
        { count: avisosAtivos },
        { count: eventosProximos },
        { count: mensagensNaoLidas },
        { data: urgentes },
        { data: expirando },
      ] = await Promise.all([
        supabase
          .from("pedidos_sacramentos")
          .select("*", { count: "exact", head: true })
          .eq("estado", "pendente"),
        supabase
          .from("homilias")
          .select("*", { count: "exact", head: true })
          .gte("created_at", startOfMonth.toISOString()),
        supabase
          .from("avisos")
          .select("*", { count: "exact", head: true })
          .eq("ativo", true),
        supabase
          .from("eventos")
          .select("*", { count: "exact", head: true })
          .eq("publicado", true)
          .gte("data_inicio", now.toISOString()),
        supabase
          .from("mensagens_contacto")
          .select("*", { count: "exact", head: true })
          .eq("lida", false),
        supabase
          .from("pedidos_sacramentos")
          .select("id, tipo, created_at, dados")
          .eq("estado", "pendente")
          .lt("created_at", in48h.toISOString())
          .order("created_at", { ascending: true })
          .limit(5),
        supabase
          .from("avisos")
          .select("id, titulo, data_expiracao")
          .eq("ativo", true)
          .lt("data_expiracao", in24h.toISOString())
          .gt("data_expiracao", now.toISOString())
          .order("data_expiracao", { ascending: true })
          .limit(5),
      ]);

      setStats({
        pedidosPendentes: pedidosPendentes || 0,
        homiliasMes: homiliasMes || 0,
        avisosAtivos: avisosAtivos || 0,
        eventosProximos: eventosProximos || 0,
        mensagensNaoLidas: mensagensNaoLidas || 0,
      });

      setPedidosUrgentes((urgentes as PedidoUrgente[]) || []);
      setAvisosExpirando((expirando as AvisoExpirando[]) || []);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);

    if (diffDays > 0) {
      return t("dashboard.time.ago", { 
        value: diffDays, 
        unit: diffDays > 1 ? t("dashboard.time.days") : t("dashboard.time.day") 
      });
    }
    return t("dashboard.time.ago", { 
      value: diffHours, 
      unit: diffHours > 1 ? t("dashboard.time.hours") : t("dashboard.time.hour") 
    });
  };

  const formatTimeUntil = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = date.getTime() - now.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

    if (diffHours < 1) {
      return t("dashboard.time.lessThanHour");
    }
    return t("dashboard.time.in", { 
      value: diffHours, 
      unit: diffHours > 1 ? t("dashboard.time.hours") : t("dashboard.time.hour") 
    });
  };

  const StatCard = ({
    title,
    value,
    icon: Icon,
    href,
    highlight,
  }: {
    title: string;
    value: number;
    icon: typeof FileText;
    href: string;
    highlight?: boolean;
  }) => (
    <Link to={href}>
      <Card className="transition-shadow hover:shadow-heritage">
        <CardContent className="flex items-center gap-4 p-6">
          <div
            className={`rounded-lg p-3 ${
              highlight
                ? "bg-orange-100 text-orange-600"
                : "bg-secondary text-muted-foreground"
            }`}
          >
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p
              className={`text-2xl font-bold ${
                highlight ? "text-orange-600" : "text-foreground"
              }`}
            >
              {isLoading ? <Skeleton className="h-8 w-12" /> : value}
            </p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );

  return (
    <div className="space-y-6">
      {/* Welcome Message */}
      <div>
        <h1 className="font-serif text-2xl font-semibold text-foreground">
          {t("dashboard.welcome")}{profile?.nome ? `, ${profile.nome.split(" ")[0]}` : ""}!
        </h1>
        <p className="text-muted-foreground">
          {t("dashboard.summary")}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard
          title={t("dashboard.stats.pendingRequests")}
          value={stats?.pedidosPendentes || 0}
          icon={FileText}
          href="/admin/pedidos"
          highlight={(stats?.pedidosPendentes || 0) > 0}
        />
        <StatCard
          title={t("dashboard.stats.unreadMessages")}
          value={stats?.mensagensNaoLidas || 0}
          icon={MessageSquare}
          href="/admin/mensagens"
          highlight={(stats?.mensagensNaoLidas || 0) > 0}
        />
        <StatCard
          title={t("dashboard.stats.homiliesThisMonth")}
          value={stats?.homiliasMes || 0}
          icon={Mic}
          href="/admin/homilias"
        />
        <StatCard
          title={t("dashboard.stats.activeNotices")}
          value={stats?.avisosAtivos || 0}
          icon={Bell}
          href="/admin/avisos"
        />
        <StatCard
          title={t("dashboard.stats.upcomingEvents")}
          value={stats?.eventosProximos || 0}
          icon={Calendar}
          href="/admin/eventos"
        />
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">{t("dashboard.quickActions.title")}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/admin/homilias/nova">
                <Plus className="mr-2 h-4 w-4" />
                {t("dashboard.quickActions.newHomily")}
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/admin/avisos/novo">
                <Plus className="mr-2 h-4 w-4" />
                {t("dashboard.quickActions.newNotice")}
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/admin/eventos?action=new">
                <Plus className="mr-2 h-4 w-4" />
                {t("dashboard.quickActions.newEvent")}
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Alerts Section */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Urgent Requests */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="flex items-center gap-2 text-lg">
              <AlertTriangle className="h-5 w-5 text-orange-500" />
              {t("dashboard.alerts.requiresAttention")}
            </CardTitle>
            {pedidosUrgentes.length > 0 && (
              <Badge variant="destructive">{pedidosUrgentes.length}</Badge>
            )}
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            ) : pedidosUrgentes.length > 0 ? (
              <div className="space-y-3">
                {pedidosUrgentes.map((pedido) => (
                  <Link
                    key={pedido.id}
                    to={`/admin/pedidos/${pedido.id}`}
                    className="flex items-center justify-between rounded-lg border border-orange-200 bg-orange-50 p-3 transition-colors hover:bg-orange-100"
                  >
                    <div>
                      <p className="font-medium text-orange-900">
                        {t(`types.${pedido.tipo}`, { defaultValue: pedido.tipo })}
                      </p>
                      <p className="text-sm text-orange-700">
                        {(pedido.dados as { nome?: string })?.nome || t("dashboard.noName")}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-orange-600">
                      <Clock className="h-4 w-4" />
                      {formatTimeAgo(pedido.created_at)}
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="py-4 text-center text-sm text-muted-foreground">
                {t("dashboard.alerts.noUrgentRequests")}
              </p>
            )}
          </CardContent>
        </Card>

        {/* Expiring Notices */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Clock className="h-5 w-5 text-yellow-500" />
              {t("dashboard.alerts.expiringNotices")}
            </CardTitle>
            {avisosExpirando.length > 0 && (
              <Badge className="bg-yellow-100 text-yellow-800">
                {avisosExpirando.length}
              </Badge>
            )}
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            ) : avisosExpirando.length > 0 ? (
              <div className="space-y-3">
                {avisosExpirando.map((aviso) => (
                  <Link
                    key={aviso.id}
                    to={`/admin/avisos/${aviso.id}`}
                    className="flex items-center justify-between rounded-lg border border-yellow-200 bg-yellow-50 p-3 transition-colors hover:bg-yellow-100"
                  >
                    <p className="font-medium text-yellow-900">{aviso.titulo}</p>
                    <div className="flex items-center gap-2 text-sm text-yellow-600">
                      <Clock className="h-4 w-4" />
                      {formatTimeUntil(aviso.data_expiracao)}
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="py-4 text-center text-sm text-muted-foreground">
                {t("dashboard.alerts.noExpiringNotices")}
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Liturgical Color Calendar */}
      <LiturgicalColorDemo />

      {/* Placeholder for future analytics */}
      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <TrendingUp className="h-12 w-12 text-muted-foreground/50" />
          <h3 className="mt-4 font-medium text-muted-foreground">
            {t("dashboard.analytics.comingSoon")}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("dashboard.analytics.description")}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
