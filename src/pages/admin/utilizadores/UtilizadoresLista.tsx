import { useState } from "react";
import { Search, Users, Shield, ShieldCheck, ShieldAlert, Eye, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { useUsers, type UserWithRoles } from "@/hooks/useUsers";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "@/hooks/use-toast";
import type { Database } from "@/integrations/supabase/types";

type AppRole = Database["public"]["Enums"]["app_role"];

const ROLE_CONFIG: Record<AppRole, { label: string; icon: typeof Shield; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  super_admin: { label: "Super Admin", icon: ShieldAlert, variant: "destructive" },
  admin: { label: "Admin", icon: ShieldCheck, variant: "default" },
  editor: { label: "Editor", icon: Shield, variant: "secondary" },
  viewer: { label: "Visualizador", icon: Eye, variant: "outline" },
};

const ALL_ROLES: AppRole[] = ["super_admin", "admin", "editor", "viewer"];

export default function UtilizadoresLista() {
  const { users, isLoading, addRole, removeRole, isUpdating } = useUsers();
  const { user: currentUser, hasRole } = useAuth();
  const isSuperAdmin = hasRole("super_admin");

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<AppRole | "todos">("todos");
  const [pendingAction, setPendingAction] = useState<{
    type: "add" | "remove";
    userId: string;
    userName: string;
    role: AppRole;
  } | null>(null);

  const filtered = users.filter((u) => {
    const matchesSearch = u.nome.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === "todos" || u.roles.includes(roleFilter);
    return matchesSearch && matchesRole;
  });

  const handleConfirmAction = async () => {
    if (!pendingAction) return;
    try {
      if (pendingAction.type === "add") {
        await addRole({ userId: pendingAction.userId, role: pendingAction.role });
        toast({ title: `Papel "${ROLE_CONFIG[pendingAction.role].label}" atribuído a ${pendingAction.userName}` });
      } else {
        await removeRole({ userId: pendingAction.userId, role: pendingAction.role });
        toast({ title: `Papel "${ROLE_CONFIG[pendingAction.role].label}" removido de ${pendingAction.userName}` });
      }
    } catch {
      toast({ title: "Erro ao atualizar papel", variant: "destructive" });
    }
    setPendingAction(null);
  };

  const getInitials = (name: string) =>
    name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();

  const getAvailableRoles = (user: UserWithRoles): AppRole[] =>
    ALL_ROLES.filter((r) => !user.roles.includes(r));

  const canModifyUser = (targetUser: UserWithRoles) => {
    if (targetUser.id === currentUser?.id) return false;
    if (!isSuperAdmin) return false;
    return true;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-serif text-2xl font-semibold text-foreground">
          Gestão de Utilizadores
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Gerir utilizadores e os seus papéis de acesso.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Pesquisar por nome..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={roleFilter} onValueChange={(v) => setRoleFilter(v as AppRole | "todos")}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Filtrar por papel" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todos os papéis</SelectItem>
            {ALL_ROLES.map((role) => (
              <SelectItem key={role} value={role}>
                {ROLE_CONFIG[role].label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Utilizador</TableHead>
              <TableHead>Papéis</TableHead>
              {isSuperAdmin && <TableHead className="w-[200px]">Ações</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><div className="flex items-center gap-3"><Skeleton className="h-10 w-10 rounded-full" /><Skeleton className="h-4 w-32" /></div></TableCell>
                  <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                  {isSuperAdmin && <TableCell><Skeleton className="h-8 w-32" /></TableCell>}
                </TableRow>
              ))
            ) : filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={isSuperAdmin ? 3 : 2} className="h-32 text-center">
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <Users className="h-8 w-8" />
                    <p>Nenhum utilizador encontrado</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((u) => (
                <TableRow key={u.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={u.avatar_url || undefined} />
                        <AvatarFallback className="bg-primary/10 text-primary text-sm">
                          {getInitials(u.nome)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-foreground">
                          {u.nome}
                          {u.id === currentUser?.id && (
                            <span className="ml-2 text-xs text-muted-foreground">(Você)</span>
                          )}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1.5">
                      {u.roles.length === 0 ? (
                        <span className="text-sm text-muted-foreground">Sem papéis</span>
                      ) : (
                        u.roles.map((role) => {
                          const config = ROLE_CONFIG[role];
                          const Icon = config.icon;
                          return (
                            <Badge key={role} variant={config.variant} className="gap-1">
                              <Icon className="h-3 w-3" />
                              {config.label}
                              {canModifyUser(u) && (
                                <button
                                  onClick={() => setPendingAction({ type: "remove", userId: u.id, userName: u.nome, role })}
                                  className="ml-1 rounded-full hover:bg-background/20"
                                  disabled={isUpdating}
                                >
                                  <X className="h-3 w-3" />
                                </button>
                              )}
                            </Badge>
                          );
                        })
                      )}
                    </div>
                  </TableCell>
                  {isSuperAdmin && (
                    <TableCell>
                      {canModifyUser(u) && getAvailableRoles(u).length > 0 && (
                        <Select
                          onValueChange={(role) =>
                            setPendingAction({ type: "add", userId: u.id, userName: u.nome, role: role as AppRole })
                          }
                        >
                          <SelectTrigger className="h-8 w-[160px]">
                            <Plus className="mr-1 h-3 w-3" />
                            <SelectValue placeholder="Adicionar papel" />
                          </SelectTrigger>
                          <SelectContent>
                            {getAvailableRoles(u).map((role) => (
                              <SelectItem key={role} value={role}>
                                {ROLE_CONFIG[role].label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    </TableCell>
                  )}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Confirmation Dialog */}
      <AlertDialog open={!!pendingAction} onOpenChange={() => setPendingAction(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {pendingAction?.type === "add" ? "Atribuir papel?" : "Remover papel?"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {pendingAction?.type === "add"
                ? `Pretende atribuir o papel "${pendingAction && ROLE_CONFIG[pendingAction.role].label}" a ${pendingAction?.userName}?`
                : `Pretende remover o papel "${pendingAction && ROLE_CONFIG[pendingAction.role].label}" de ${pendingAction?.userName}?`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmAction} disabled={isUpdating}>
              {isUpdating ? "A processar..." : "Confirmar"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
