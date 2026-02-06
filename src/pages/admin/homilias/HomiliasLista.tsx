import { useState } from "react";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import { pt, enUS } from "date-fns/locale";
import { useTranslation } from "react-i18next";
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  Headphones,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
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
import { AudioPlayer } from "@/components/admin/homilias/AudioPlayer";
import { useHomilias, Homilia } from "@/hooks/useHomilias";

const TEMPOS_LITURGICOS_KEYS = ["advento", "natal", "quaresma", "pascoa", "tempo_comum"] as const;

export default function HomiliasLista() {
  const { t, i18n } = useTranslation("admin");
  const dateLocale = i18n.language === "pt-PT" ? pt : enUS;

  const [search, setSearch] = useState("");
  const [tempoFilter, setTempoFilter] = useState("todos");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [expandedPlayer, setExpandedPlayer] = useState<string | null>(null);

  const filters = {
    search: search || undefined,
    tempoLiturgico: tempoFilter !== "todos" ? tempoFilter : undefined,
  };

  const { homilias, isLoading, deleteHomilia, isDeleting, updateHomilia } =
    useHomilias(filters);

  const handleDelete = async () => {
    if (deleteId) {
      await deleteHomilia(deleteId);
      setDeleteId(null);
    }
  };

  const togglePublicado = async (homilia: Homilia) => {
    await updateHomilia({
      id: homilia.id,
      publicado: !homilia.publicado,
    });
  };

  const getTempoLabel = (value: string | null): string => {
    if (!value) return "-";
    return t(`homilias.seasons.${value}`, value);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold text-foreground">
            {t("homilias.title")}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("homilias.subtitle")}
          </p>
        </div>
        <Button asChild>
          <Link to="/admin/homilias/nova">
            <Plus className="mr-2 h-4 w-4" />
            {t("homilias.new")}
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder={t("homilias.list.searchPlaceholder")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={tempoFilter} onValueChange={setTempoFilter}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <Filter className="mr-2 h-4 w-4" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">{t("homilias.list.filters.allSeasons")}</SelectItem>
            {TEMPOS_LITURGICOS_KEYS.map((tempo) => (
              <SelectItem key={tempo} value={tempo}>
                {t(`homilias.seasons.${tempo}`)}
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
              <TableHead className="w-[120px]">{t("homilias.table.date")}</TableHead>
              <TableHead>{t("homilias.table.title")}</TableHead>
              <TableHead className="hidden md:table-cell">{t("homilias.table.gospel")}</TableHead>
              <TableHead className="hidden lg:table-cell">
                {t("homilias.table.season")}
              </TableHead>
              <TableHead className="hidden sm:table-cell w-[100px]">
                {t("homilias.table.stats")}
              </TableHead>
              <TableHead className="w-[100px]">{t("homilias.table.status")}</TableHead>
              <TableHead className="w-[60px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              // Loading skeletons
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell>
                    <Skeleton className="h-4 w-20" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-4 w-48" />
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <Skeleton className="h-4 w-24" />
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <Skeleton className="h-4 w-28" />
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Skeleton className="h-4 w-16" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-5 w-20" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-8 w-8" />
                  </TableCell>
                </TableRow>
              ))
            ) : homilias.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-32 text-center">
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <Headphones className="h-8 w-8" />
                    <p>{t("homilias.list.empty")}</p>
                    <Button asChild variant="outline" size="sm">
                      <Link to="/admin/homilias/nova">
                        <Plus className="mr-2 h-4 w-4" />
                        {t("homilias.createFirst")}
                      </Link>
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              homilias.map((homilia) => (
                <>
                  <TableRow key={homilia.id}>
                    <TableCell className="font-medium">
                      {format(new Date(homilia.data), "dd/MM/yyyy", { locale: dateLocale })}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <span className="font-medium">{homilia.titulo}</span>
                        {homilia.audio_url && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-6 w-fit px-2 text-xs"
                            onClick={() =>
                              setExpandedPlayer(
                                expandedPlayer === homilia.id
                                  ? null
                                  : homilia.id
                              )
                            }
                          >
                            {expandedPlayer === homilia.id
                              ? t("homilias.actions.hidePlayer")
                              : `▶ ${t("homilias.actions.play")}`}
                          </Button>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">
                      {homilia.evangelho_referencia || "-"}
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <Badge variant="secondary" className="font-normal">
                        {getTempoLabel(homilia.tempo_liturgico)}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Headphones className="h-3 w-3" />
                          {homilia.reproducoes || 0}
                        </span>
                        <span className="flex items-center gap-1">
                          <Download className="h-3 w-3" />
                          {homilia.downloads || 0}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={homilia.publicado ? "default" : "outline"}
                        className={
                          homilia.publicado
                            ? "bg-green-100 text-green-700 hover:bg-green-100 dark:bg-green-900/30 dark:text-green-400"
                            : ""
                        }
                      >
                        {homilia.publicado ? t("homilias.status.published") : t("homilias.status.draft")}
                      </Badge>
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
                            <Link to={`/admin/homilias/${homilia.id}`}>
                              <Pencil className="mr-2 h-4 w-4" />
                              {t("common.edit")}
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => togglePublicado(homilia)}
                          >
                            {homilia.publicado ? (
                              <>
                                <EyeOff className="mr-2 h-4 w-4" />
                                {t("homilias.actions.unpublish")}
                              </>
                            ) : (
                              <>
                                <Eye className="mr-2 h-4 w-4" />
                                {t("homilias.actions.publish")}
                              </>
                            )}
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            className="text-destructive focus:text-destructive"
                            onClick={() => setDeleteId(homilia.id)}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            {t("homilias.actions.delete")}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                  {/* Expanded Audio Player */}
                  {expandedPlayer === homilia.id && homilia.audio_url && (
                    <TableRow>
                      <TableCell colSpan={7} className="bg-muted/30 py-3">
                        <AudioPlayer
                          src={homilia.audio_url}
                          compact
                          className="max-w-md mx-auto"
                        />
                      </TableCell>
                    </TableRow>
                  )}
                </>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("homilias.deleteDialog.title")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("homilias.deleteDialog.description")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("common.cancel")}</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={isDeleting}
            >
              {isDeleting ? t("common.loading") : t("homilias.actions.delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
