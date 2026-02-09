import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { User, Save, Globe, Shield } from "lucide-react";
import { supportedLanguages, languageNames, type SupportedLanguage } from "@/i18n";
import { AdminBreadcrumb } from "@/components/admin/AdminBreadcrumb";

export default function Perfil() {
  const { user, profile, roles, updatePreferredLanguage } = useAuth();
  const [nome, setNome] = useState(profile?.nome || "");
  const [language, setLanguage] = useState<SupportedLanguage>(profile?.preferred_language || "pt-PT");
  const [saving, setSaving] = useState(false);

  const initials = nome
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    try {
      const { error } = await supabase
        .from("profiles")
        .update({ nome })
        .eq("id", user.id);

      if (error) throw error;

      // Update language if changed
      if (language !== profile?.preferred_language) {
        await updatePreferredLanguage(language);
      }

      toast.success("Perfil atualizado com sucesso");
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error("Erro ao atualizar perfil");
    } finally {
      setSaving(false);
    }
  };

  const roleLabels: Record<string, string> = {
    super_admin: "Super Administrador",
    admin: "Administrador",
    editor: "Editor",
    viewer: "Visualizador",
  };

  return (
    <div className="space-y-6">
      <AdminBreadcrumb />

      <div className="grid gap-6 md:grid-cols-3">
        {/* Profile Card */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-serif">
              <User className="h-5 w-5" />
              Dados Pessoais
            </CardTitle>
            <CardDescription>
              Atualize as suas informações pessoais
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={profile?.avatar_url || undefined} />
                <AvatarFallback className="bg-primary/10 text-lg font-semibold text-primary">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-foreground">{profile?.nome}</p>
                <p className="text-sm text-muted-foreground">{user?.email}</p>
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nome">Nome</Label>
                <Input
                  id="nome"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="O seu nome"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  value={user?.email || ""}
                  disabled
                  className="bg-muted"
                />
                <p className="text-xs text-muted-foreground">
                  O email não pode ser alterado
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="language" className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  Idioma Preferido
                </Label>
                <Select value={language} onValueChange={(v) => setLanguage(v as SupportedLanguage)}>
                  <SelectTrigger id="language">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {supportedLanguages.map((lng) => (
                      <SelectItem key={lng} value={lng}>
                        {languageNames[lng]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button onClick={handleSave} disabled={saving} className="gap-2">
              <Save className="h-4 w-4" />
              {saving ? "A guardar..." : "Guardar Alterações"}
            </Button>
          </CardContent>
        </Card>

        {/* Roles Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-serif text-base">
              <Shield className="h-5 w-5" />
              Permissões
            </CardTitle>
            <CardDescription>
              Os seus papéis no sistema
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {roles.map((role) => (
                <div
                  key={role}
                  className="rounded-md bg-primary/10 px-3 py-2 text-sm font-medium text-primary"
                >
                  {roleLabels[role] || role}
                </div>
              ))}
              {roles.length === 0 && (
                <p className="text-sm text-muted-foreground">Sem papéis atribuídos</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
