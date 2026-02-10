import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useUserRole } from "@/hooks/useUserRole";
import { AdminBreadcrumb } from "@/components/admin/AdminBreadcrumb";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import {
  Settings,
  Bell,
  Globe,
  Shield,
  Church,
  Info,
  Save,
  Loader2,
} from "lucide-react";

type ParishData = {
  paroquia_nome: string;
  paroquia_localizacao: string;
  paroquia_contacto: string;
  paroquia_telefone: string;
  paroquia_morada: string;
  paroquia_morada_linha2: string;
  paroquia_horario_secretaria: string;
};

export default function Configuracoes() {
  const { profile } = useAuth();
  const { getHighestRole, canManageUsers } = useUserRole();

  const [parish, setParish] = useState<ParishData>({
    paroquia_nome: "",
    paroquia_localizacao: "",
    paroquia_contacto: "",
    paroquia_telefone: "",
    paroquia_morada: "",
    paroquia_morada_linha2: "",
    paroquia_horario_secretaria: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Local UI state only — no persistence yet
  const [notifPedidos, setNotifPedidos] = useState(true);
  const [notifEventos, setNotifEventos] = useState(true);
  const [notifAvisos, setNotifAvisos] = useState(false);

  useEffect(() => {
    async function fetch() {
      const { data, error } = await supabase
        .from("configuracoes")
        .select("chave, valor")
        .in("chave", ["paroquia_nome", "paroquia_localizacao", "paroquia_contacto", "paroquia_telefone", "paroquia_morada", "paroquia_morada_linha2", "paroquia_horario_secretaria"]);

      if (!error && data) {
        const map: Record<string, string> = {};
        data.forEach((r: { chave: string; valor: string }) => {
          map[r.chave] = r.valor;
        });
        setParish({
          paroquia_nome: map.paroquia_nome ?? "",
          paroquia_localizacao: map.paroquia_localizacao ?? "",
          paroquia_contacto: map.paroquia_contacto ?? "",
          paroquia_telefone: map.paroquia_telefone ?? "",
          paroquia_morada: map.paroquia_morada ?? "",
          paroquia_morada_linha2: map.paroquia_morada_linha2 ?? "",
          paroquia_horario_secretaria: map.paroquia_horario_secretaria ?? "",
        });
      }
      setLoading(false);
    }
    fetch();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    const entries = Object.entries(parish) as [string, string][];
    const promises = entries.map(([chave, valor]) =>
      supabase
        .from("configuracoes")
        .update({ valor, updated_at: new Date().toISOString() })
        .eq("chave", chave)
    );

    const results = await Promise.all(promises);
    const hasError = results.some((r) => r.error);

    if (hasError) {
      toast.error("Erro ao guardar as definições.");
    } else {
      toast.success("Definições guardadas com sucesso.");
    }
    setSaving(false);
  };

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
            <div className="space-y-1.5">
              <Label htmlFor="parish-name">Nome</Label>
              <Input
                id="parish-name"
                value={parish.paroquia_nome}
                disabled={loading}
                onChange={(e) => setParish((p) => ({ ...p, paroquia_nome: e.target.value }))}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="parish-location">Localização</Label>
              <Input
                id="parish-location"
                value={parish.paroquia_localizacao}
                disabled={loading}
                onChange={(e) => setParish((p) => ({ ...p, paroquia_localizacao: e.target.value }))}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="parish-contact">Contacto</Label>
              <Input
                id="parish-contact"
                value={parish.paroquia_contacto}
                disabled={loading}
                onChange={(e) => setParish((p) => ({ ...p, paroquia_contacto: e.target.value }))}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="parish-phone">Telefone</Label>
              <Input
                id="parish-phone"
                value={parish.paroquia_telefone}
                disabled={loading}
                onChange={(e) => setParish((p) => ({ ...p, paroquia_telefone: e.target.value }))}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="parish-address">Morada</Label>
              <Input
                id="parish-address"
                value={parish.paroquia_morada}
                disabled={loading}
                onChange={(e) => setParish((p) => ({ ...p, paroquia_morada: e.target.value }))}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="parish-address2">Morada (linha 2)</Label>
              <Input
                id="parish-address2"
                value={parish.paroquia_morada_linha2}
                disabled={loading}
                onChange={(e) => setParish((p) => ({ ...p, paroquia_morada_linha2: e.target.value }))}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="parish-hours">Horário de Secretaria</Label>
              <Input
                id="parish-hours"
                value={parish.paroquia_horario_secretaria}
                disabled={loading}
                onChange={(e) => setParish((p) => ({ ...p, paroquia_horario_secretaria: e.target.value }))}
              />
            </div>
            <Button onClick={handleSave} disabled={saving || loading} className="w-full">
              {saving ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Save className="mr-2 h-4 w-4" />
              )}
              Guardar alterações
            </Button>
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
