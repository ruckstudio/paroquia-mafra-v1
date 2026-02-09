import { useState } from "react";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import { pt } from "date-fns/locale";
import {
  Search,
  Filter,
  MoreHorizontal,
  Pencil,
  Trash2,
  Calendar,
  Plus,
  Eye,
  EyeOff,
  MapPin,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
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
  useEventos,
  CategoriaEvento,
  CATEGORIA_LABELS,
  CATEGORIA_COLORS,
} from "@/hooks/useEventos";

const CATEGORIAS: CategoriaEvento[] = ["liturgica", "cultural", "social", "formacao", "jovens", "outro"];

export default function EventosLista() {
  const [categoriaFilter, setCategoriaFilter] = useState<CategoriaEvento | "todos">("todos");
  const [publicadoFilter, setPublicadoFilter] = useState<"todos" | "publicados" | "rascunhos">("todos");
  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filters = {
    categoria: categoriaFilter !== "todos" ? categoriaFilter : undefined,
    publicado: publicadoFilter === "publicados" ? true : publicadoFilter === "rascunhos" ? false : undefined,
    search: search || undefined,
  };

  const { eventos, isLoading, deleteEvento, isDeleting, togglePublicado, isToggling } =
    useEventos(filters);

  const handleDelete = async () => {
    if (deleteId) {
      await deleteEvento(deleteId);
      setDeleteId(null);
    }
  };

  const isPast = (dataInicio: string): boolean => {
    return new Date(dataInicio) < new Date();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold text-foreground">Eventos</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Gerir eventos e atividades da paróquia.
          </p>
        </div>
        <Button asChild>
          <Link to="/admin/eventos/novo">
            <Plus className="mr-2 h-4 w-4" />
            Novo evento
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Pesquisar eventos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select
          value={categoriaFilter}
          onValueChange={(v) => setCategoriaFilter(v as CategoriaEvento | "todos")}
        >
          <SelectTrigger className="w-full sm:w-[160px]">
            <Filter className="mr-2 h-4 w-4" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todas categorias</SelectItem>
            {CATEGORIAS.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {CATEGORIA_LABELS[cat]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={publicadoFilter}
          onValueChange={(v) => setPublicadoFilter(v as "todos" | "publicados" | "rascunhos")}
        >
          <SelectTrigger className="w-full sm:w-[160px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todos</SelectItem>
            <SelectItem value="publicados">
              <span className="flex items-center gap-2"><Eye className="h-4 w-4" /> Publicados</span>
            </SelectItem>
            <SelectItem value="rascunhos">
              <span className="flex items-center gap-2"><EyeOff className="h-4 w-4" /> Rascunhos</span>
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Evento</TableHead>
              <TableHead className="hidden md:table-cell w-[120px]">Categoria</TableHead>
              <TableHead className="hidden lg:table-cell">Data</TableHead>
              <TableHead className="hidden lg:table-cell">Local</TableHead>
              <TableHead className="w-[100px]">Publicado</TableHead>
              <TableHead className="w-[60px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-4 w-48" /></TableCell>
                  <TableCell className="hidden md:table-cell"><Skeleton className="h-5 w-20" /></TableCell>
                  <TableCell className="hidden lg:table-cell"><Skeleton className="h-4 w-32" /></TableCell>
                  <TableCell className="hidden lg:table-cell"><Skeleton className="h-4 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-10" /></TableCell>
                  <TableCell><Skeleton className="h-8 w-8" /></TableCell>
                </TableRow>
              ))
            ) : eventos.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-32 text-center">
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <Calendar className="h-8 w-8" />
                    <p>Nenhum evento encontrado.</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              eventos.map((evento) => {
                const catColor = CATEGORIA_COLORS[evento.categoria as CategoriaEvento] ?? CATEGORIA_COLORS.outro;
                const past = isPast(evento.data_inicio);

                return (
                  <TableRow key={evento.id} className={past ? "opacity-60" : ""}>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <span className="font-medium">{evento.titulo}</span>
                        {evento.descricao && (
                          <p className="line-clamp-1 text-sm text-muted-foreground">
                            {evento.descricao}
                          </p>
                        )}
                        {evento.inscricao_necessaria && (
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Users className="h-3 w-3" />
                            Inscrição necessária
                            {evento.limite_vagas && ` (${evento.limite_vagas} vagas)`}
                          </span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <Badge className={`${catColor.bg} ${catColor.text} border-0`}>
                        {CATEGORIA_LABELS[evento.categoria as CategoriaEvento] ?? evento.categoria}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {format(new Date(evento.data_inicio), "dd/MM/yy HH:mm", { locale: pt })}
                      </div>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        {evento.local}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Switch
                        checked={evento.publicado ?? false}
                        onCheckedChange={() =>
                          togglePublicado({ id: evento.id, publicado: !evento.publicado })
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
                            <Link to={`/admin/eventos/${evento.id}`}>
                              <Pencil className="mr-2 h-4 w-4" />
                              Editar
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            className="text-destructive focus:text-destructive"
                            onClick={() => setDeleteId(evento.id)}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Eliminar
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

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Eliminar evento?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação não pode ser desfeita. O evento será permanentemente removido.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={isDeleting}
            >
              {isDeleting ? "A eliminar..." : "Eliminar"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
