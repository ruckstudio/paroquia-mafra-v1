import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { format } from "date-fns";
import {
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Trash2,
  MessageSquare,
  Mail,
  MailOpen,
  User,
  Calendar,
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
import { useMensagens } from "@/hooks/useMensagens";

type EstadoFiltro = "todas" | "lidas" | "nao_lidas";

export default function MensagensLista() {
  const { t } = useTranslation("admin");
  const [estadoFilter, setEstadoFilter] = useState<EstadoFiltro>("todas");
  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filters = {
    search: search || undefined,
    lida: estadoFilter === "lidas" ? true : estadoFilter === "nao_lidas" ? false : undefined,
  };

  const { mensagens, isLoading, deleteMensagem, toggleLida, isDeleting } = useMensagens(filters);

  const handleDelete = async () => {
    if (deleteId) {
      await deleteMensagem(deleteId);
      setDeleteId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-semibold text-foreground">{t("mensagens.title")}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {t("mensagens.subtitle")}
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder={t("mensagens.searchPlaceholder")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={estadoFilter} onValueChange={(v) => setEstadoFilter(v as EstadoFiltro)}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <Filter className="mr-2 h-4 w-4" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todas">{t("mensagens.filters.all")}</SelectItem>
            <SelectItem value="nao_lidas">{t("mensagens.filters.unread")}</SelectItem>
            <SelectItem value="lidas">{t("mensagens.filters.read")}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("mensagens.table.name")}</TableHead>
              <TableHead className="hidden md:table-cell">{t("mensagens.table.email")}</TableHead>
              <TableHead>{t("mensagens.table.subject")}</TableHead>
              <TableHead className="hidden sm:table-cell w-[100px]">{t("mensagens.table.date")}</TableHead>
              <TableHead className="w-[100px]">{t("mensagens.table.status")}</TableHead>
              <TableHead className="w-[60px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                  <TableCell className="hidden md:table-cell"><Skeleton className="h-4 w-40" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-48" /></TableCell>
                  <TableCell className="hidden sm:table-cell"><Skeleton className="h-4 w-20" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                  <TableCell><Skeleton className="h-8 w-8" /></TableCell>
                </TableRow>
              ))
            ) : mensagens.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-32 text-center">
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <MessageSquare className="h-8 w-8" />
                    <p>{t("mensagens.empty")}</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              mensagens.map((msg) => (
                <TableRow key={msg.id} className={!msg.lida ? "bg-primary/5" : ""}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span className={!msg.lida ? "font-semibold" : "font-medium"}>{msg.nome}</span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                    {msg.email}
                  </TableCell>
                  <TableCell>
                    <span className={!msg.lida ? "font-semibold" : ""}>{msg.assunto}</span>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {format(new Date(msg.created_at), "dd/MM/yy")}
                    </span>
                  </TableCell>
                  <TableCell>
                    {msg.lida ? (
                      <Badge variant="secondary" className="gap-1">
                        <MailOpen className="h-3 w-3" />
                        {t("mensagens.status.read")}
                      </Badge>
                    ) : (
                      <Badge className="gap-1 bg-primary/10 text-primary border-0">
                        <Mail className="h-3 w-3" />
                        {t("mensagens.status.new")}
                      </Badge>
                    )}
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
                          <Link to={`/admin/mensagens/${msg.id}`}>
                            <Eye className="mr-2 h-4 w-4" />
                            {t("mensagens.actions.viewDetail")}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => toggleLida({ id: msg.id, lida: !msg.lida })}>
                          {msg.lida ? (
                            <><Mail className="mr-2 h-4 w-4" />{t("mensagens.actions.markUnread")}</>
                          ) : (
                            <><MailOpen className="mr-2 h-4 w-4" />{t("mensagens.actions.markRead")}</>
                          )}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-destructive focus:text-destructive"
                          onClick={() => setDeleteId(msg.id)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          {t("mensagens.actions.delete")}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("mensagens.deleteDialog.title")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("mensagens.deleteDialog.description")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("common.cancel")}</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={isDeleting}
            >
              {isDeleting ? t("mensagens.deleteDialog.deleting") : t("mensagens.actions.delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
