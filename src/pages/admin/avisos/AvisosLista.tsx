import { useState } from "react";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import { pt, enUS } from "date-fns/locale";
import { useTranslation } from "react-i18next";
import {
  Search,
  Filter,
  MoreHorizontal,
  Pencil,
  Trash2,
  Bell,
  Plus,
  Eye,
  EyeOff,
  ExternalLink,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAvisos,
  TipoAviso,
  TIPO_COLORS,
} from "@/hooks/useAvisos";

const TIPOS: TipoAviso[] = ["urgente", "importante", "informativo"];

export default function AvisosLista() {
  const { t, i18n } = useTranslation("admin");
  const dateLocale = i18n.language === "pt-PT" ? pt : enUS;

  const [activeTab, setActiveTab] = useState<TipoAviso | "todos">("todos");
  const [ativoFilter, setAtivoFilter] = useState<"todos" | "ativos" | "inativos">("todos");
  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filters = {
    tipo: activeTab !== "todos" ? activeTab : undefined,
    ativo: ativoFilter === "ativos" ? true : ativoFilter === "inativos" ? false : undefined,
    search: search || undefined,
  };

  const { avisos, isLoading, deleteAviso, isDeleting, toggleAtivo, isToggling, countsByType } =
    useAvisos(filters);

  const handleDelete = async () => {
    if (deleteId) {
      await deleteAviso(deleteId);
      setDeleteId(null);
    }
  };

  const handleToggleAtivo = async (id: string, currentAtivo: boolean) => {
    await toggleAtivo({ id, ativo: !currentAtivo });
  };

  const isExpired = (dataExpiracao: string | null): boolean => {
    if (!dataExpiracao) return false;
    return new Date(dataExpiracao) < new Date();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold text-foreground">
            {t("avisos.title")}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("avisos.subtitle")}
          </p>
        </div>
        <Button asChild>
          <Link to="/admin/avisos/novo">
            <Plus className="mr-2 h-4 w-4" />
            {t("avisos.new")}
          </Link>
        </Button>
      </div>

      {/* Tabs by Type */}
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as TipoAviso | "todos")}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="todos">{t("avisos.filters.all")}</TabsTrigger>
          {TIPOS.map((tipo) => (
            <TabsTrigger key={tipo} value={tipo} className="gap-2">
              {t(`avisos.types.${tipo}`)}
              {countsByType[tipo] > 0 && (
                <Badge variant="secondary" className="ml-1 h-5 min-w-[20px] px-1">
                  {countsByType[tipo]}
                </Badge>
              )}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={activeTab} className="mt-6 space-y-4">
          {/* Filters */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder={t("avisos.list.searchPlaceholder")}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select
              value={ativoFilter}
              onValueChange={(v) => setAtivoFilter(v as "todos" | "ativos" | "inativos")}
            >
              <SelectTrigger className="w-full sm:w-[160px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">{t("avisos.filters.all")}</SelectItem>
                <SelectItem value="ativos">
                  <span className="flex items-center gap-2">
                    <Eye className="h-4 w-4" /> {t("avisos.filters.active")}
                  </span>
                </SelectItem>
                <SelectItem value="inativos">
                  <span className="flex items-center gap-2">
                    <EyeOff className="h-4 w-4" /> {t("avisos.filters.inactive")}
                  </span>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Table */}
          <div className="rounded-lg border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("avisos.table.title")}</TableHead>
                  {activeTab === "todos" && (
                    <TableHead className="hidden md:table-cell w-[120px]">
                      {t("avisos.table.type")}
                    </TableHead>
                  )}
                  <TableHead className="hidden lg:table-cell">{t("avisos.table.dates")}</TableHead>
                  <TableHead className="w-[100px]">{t("avisos.table.active")}</TableHead>
                  <TableHead className="w-[60px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell>
                        <Skeleton className="h-4 w-48" />
                      </TableCell>
                      {activeTab === "todos" && (
                        <TableCell className="hidden md:table-cell">
                          <Skeleton className="h-5 w-20" />
                        </TableCell>
                      )}
                      <TableCell className="hidden lg:table-cell">
                        <Skeleton className="h-4 w-32" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-5 w-10" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-8 w-8" />
                      </TableCell>
                    </TableRow>
                  ))
                ) : avisos.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={activeTab === "todos" ? 5 : 4}
                      className="h-32 text-center"
                    >
                      <div className="flex flex-col items-center gap-2 text-muted-foreground">
                        <Bell className="h-8 w-8" />
                        <p>{t("avisos.list.empty")}</p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  avisos.map((aviso) => {
                    const tipoColor = TIPO_COLORS[aviso.tipo as TipoAviso];
                    const expired = isExpired(aviso.data_expiracao);

                    return (
                      <TableRow key={aviso.id} className={expired ? "opacity-60" : ""}>
                        <TableCell>
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{aviso.titulo}</span>
                              {aviso.link_url && (
                                <ExternalLink className="h-3 w-3 text-muted-foreground" />
                              )}
                            </div>
                            {aviso.conteudo && (
                              <p className="line-clamp-1 text-sm text-muted-foreground">
                                {aviso.conteudo}
                              </p>
                            )}
                          </div>
                        </TableCell>
                        {activeTab === "todos" && (
                          <TableCell className="hidden md:table-cell">
                            <Badge className={`${tipoColor.bg} ${tipoColor.text} border-0`}>
                              {t(`avisos.types.${aviso.tipo}`)}
                            </Badge>
                          </TableCell>
                        )}
                        <TableCell className="hidden lg:table-cell">
                          <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {t("avisos.table.created")}: {format(new Date(aviso.created_at!), "dd/MM/yy", { locale: dateLocale })}
                            </span>
                            {aviso.data_expiracao && (
                              <span
                                className={`flex items-center gap-1 ${
                                  expired ? "text-destructive" : ""
                                }`}
                              >
                                {expired ? t("avisos.table.expired") : t("avisos.table.expires")}:{" "}
                                {format(new Date(aviso.data_expiracao), "dd/MM/yy", { locale: dateLocale })}
                              </span>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Switch
                            checked={aviso.ativo ?? false}
                            onCheckedChange={() =>
                              handleToggleAtivo(aviso.id, aviso.ativo ?? false)
                            }
                            disabled={isToggling}
                          />
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem asChild>
                                <Link to={`/admin/avisos/${aviso.id}`}>
                                  <Pencil className="mr-2 h-4 w-4" />
                                  {t("avisos.actions.edit")}
                                </Link>
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                className="text-destructive focus:text-destructive"
                                onClick={() => setDeleteId(aviso.id)}
                              >
                                <Trash2 className="mr-2 h-4 w-4" />
                                {t("avisos.actions.delete")}
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("avisos.deleteDialog.title")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("avisos.deleteDialog.description")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("common.cancel")}</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={isDeleting}
            >
              {isDeleting ? t("common.loading") : t("avisos.actions.delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
