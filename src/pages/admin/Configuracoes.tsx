import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useUserRole } from "@/hooks/useUserRole";
import { AdminBreadcrumb } from "@/components/admin/AdminBreadcrumb";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  Settings,
  Bell,
  Globe,
  Shield,
  Church,
  Info,
} from "lucide-react";

export default function Configuracoes() {
  const { profile } = useAuth();
  const { getHighestRole, canManageUsers } = useUserRole();

  // Local UI state only — no persistence yet
  const [notifPedidos, setNotifPedidos] = useState(true);
  const [notifEventos, setNotifEventos] = useState(true);
  const [notifAvisos, setNotifAvisos] = useState(false);

  return (
    <div className="space-y-6">
      <AdminBreadcrumb />

      <div>
        <h1 className="font-serif text-2xl font-semibold text-foreground">Definições</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Configurações gerais do painel de administração.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Info da Paróquia */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Church className="h-5 w-5 text-primary" />
              Informação da Paróquia
            </CardTitle>
            <CardDescription>Dados gerais apresentados no site público.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
              <Label className="text-muted-foreground">Nome</Label>
              <p className="text-sm font-medium">Paróquia de São Bartolomeu</p>
            </div>
            <div className="space-y-1">
              <Label className="text-muted-foreground">Localização</Label>
              <p className="text-sm font-medium">Coimbra, Portugal</p>
            </div>
            <div className="space-y-1">
              <Label className="text-muted-foreground">Contacto</Label>
              <p className="text-sm font-medium">geral@paroquiasaobartolomeu.pt</p>
            </div>
            <div className="flex items-center gap-2 rounded-md bg-muted/50 p-3 text-xs text-muted-foreground">
              <Info className="h-4 w-4 shrink-0" />
              <span>A edição destes dados estará disponível numa versão futura.</span>
            </div>
          </CardContent>
        </Card>

        {/* Notificações */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Bell className="h-5 w-5 text-primary" />
              Notificações
            </CardTitle>
            <CardDescription>Preferências de notificação do painel.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Novos pedidos</Label>
                <p className="text-xs text-muted-foreground">
                  Receber alerta ao chegar um pedido de sacramento.
                </p>
              </div>
              <Switch checked={notifPedidos} onCheckedChange={setNotifPedidos} />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Eventos próximos</Label>
                <p className="text-xs text-muted-foreground">
                  Lembrete de eventos nos próximos 7 dias.
                </p>
              </div>
              <Switch checked={notifEventos} onCheckedChange={setNotifEventos} />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Avisos expirados</Label>
                <p className="text-xs text-muted-foreground">
                  Alerta quando um aviso ultrapassa a data de expiração.
                </p>
              </div>
              <Switch checked={notifAvisos} onCheckedChange={setNotifAvisos} />
            </div>
            <div className="flex items-center gap-2 rounded-md bg-muted/50 p-3 text-xs text-muted-foreground">
              <Info className="h-4 w-4 shrink-0" />
              <span>As notificações por email serão ativadas numa versão futura.</span>
            </div>
          </CardContent>
        </Card>

        {/* Idioma / Localização */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Globe className="h-5 w-5 text-primary" />
              Idioma e Localização
            </CardTitle>
            <CardDescription>Configurações regionais do site.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
              <Label className="text-muted-foreground">Idioma predefinido</Label>
              <p className="text-sm font-medium">Português (Portugal)</p>
            </div>
            <div className="space-y-1">
              <Label className="text-muted-foreground">Fuso horário</Label>
              <p className="text-sm font-medium">Europe/Lisbon (WET/WEST)</p>
            </div>
            <div className="space-y-1">
              <Label className="text-muted-foreground">Formato de data</Label>
              <p className="text-sm font-medium">DD/MM/AAAA</p>
            </div>
          </CardContent>
        </Card>

        {/* Segurança */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Shield className="h-5 w-5 text-primary" />
              Segurança e Acessos
            </CardTitle>
            <CardDescription>Resumo de permissões e acesso.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
              <Label className="text-muted-foreground">Utilizador atual</Label>
              <p className="text-sm font-medium">{profile?.nome ?? "—"}</p>
            </div>
            <div className="space-y-1">
              <Label className="text-muted-foreground">Papel mais elevado</Label>
              <div className="mt-1">
                <Badge variant="secondary" className="capitalize">
                  {getHighestRole()?.replace("_", " ") ?? "Sem papel"}
                </Badge>
              </div>
            </div>
            <div className="space-y-1">
              <Label className="text-muted-foreground">Gerir utilizadores</Label>
              <p className="text-sm font-medium">
                {canManageUsers() ? "Sim — acesso total" : "Não — apenas visualização"}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Versão */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Settings className="h-3.5 w-3.5" />
        <span>Versão do painel: 1.0.0</span>
      </div>
    </div>
  );
}
