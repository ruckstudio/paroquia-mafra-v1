import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Filter,
  MoreHorizontal,
  Pencil,
  Trash2,
  Clock,
  Plus,
  Eye,
  EyeOff,
} from "lucide-react";
import { Button } from "@/components/ui/button";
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
  useHorarios,
  TipoHorario,
  TIPO_LABELS,
  TIPO_COLORS,
  DIAS_SEMANA,
} from "@/hooks/useHorarios";

const TIPOS: TipoHorario[] = ["dominical", "ferial", "especial"];

export default function HorariosLista() {
  const [tipoFilter, setTipoFilter] = useState<TipoHorario | "todos">("todos");
  const [ativoFilter, setAtivoFilter] = useState<"todos" | "ativos" | "inativos">("todos");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filters = {
    tipo: tipoFilter !== "todos" ? tipoFilter : undefined,
    ativo: ativoFilter === "ativos" ? true : ativoFilter === "inativos" ? false : undefined,
  };

  const { horarios, isLoading, deleteHorario, isDeleting, toggleAtivo, isToggling } =
    useHorarios(filters);

  const handleDelete = async () => {
    if (deleteId) {
      await deleteHorario(deleteId);
      setDeleteId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold text-foreground">Horários de Missas</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Gerir os horários de missas e celebrações.
          </p>
        </div>
        <Button asChild>
          <Link to="/admin/horarios/novo">
            <Plus className="mr-2 h-4 w-4" />
            Novo horário
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Select
          value={tipoFilter}
          onValueChange={(v) => setTipoFilter(v as TipoHorario | "todos")}
        >
          <SelectTrigger className="w-full sm:w-[200px]">
            <Filter className="mr-2 h-4 w-4" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todos os tipos</SelectItem>
            {TIPOS.map((tipo) => (
              <SelectItem key={tipo} value={tipo}>
                {TIPO_LABELS[tipo]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={ativoFilter}
          onValueChange={(v) => setAtivoFilter(v as "todos" | "ativos" | "inativos")}
        >
          <SelectTrigger className="w-full sm:w-[160px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todos</SelectItem>
            <SelectItem value="ativos">
              <span className="flex items-center gap-2"><Eye className="h-4 w-4" /> Ativos</span>
            </SelectItem>
            <SelectItem value="inativos">
              <span className="flex items-center gap-2"><EyeOff className="h-4 w-4" /> Inativos</span>
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tipo</TableHead>
              <TableHead>Dia</TableHead>
              <TableHead>Hora</TableHead>
              <TableHead className="hidden md:table-cell">Local</TableHead>
              <TableHead className="hidden lg:table-cell">Observação</TableHead>
              <TableHead className="w-[100px]">Ativo</TableHead>
              <TableHead className="w-[60px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-16" /></TableCell>
                  <TableCell className="hidden md:table-cell"><Skeleton className="h-4 w-24" /></TableCell>
                  <TableCell className="hidden lg:table-cell"><Skeleton className="h-4 w-32" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-10" /></TableCell>
                  <TableCell><Skeleton className="h-8 w-8" /></TableCell>
                </TableRow>
              ))
            ) : horarios.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-32 text-center">
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <Clock className="h-8 w-8" />
                    <p>Nenhum horário encontrado.</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              horarios.map((horario) => {
                const tipoColor = TIPO_COLORS[horario.tipo as TipoHorario] ?? TIPO_COLORS.especial;

                return (
                  <TableRow key={horario.id}>
                    <TableCell>
                      <Badge className={`${tipoColor.bg} ${tipoColor.text} border-0`}>
                        {TIPO_LABELS[horario.tipo as TipoHorario] ?? horario.tipo}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm">
                      {DIAS_SEMANA[horario.dia_semana] ?? horario.dia_semana}
                    </TableCell>
                    <TableCell className="text-sm font-medium">
                      {horario.hora?.slice(0, 5)}
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                      {horario.local}
                    </TableCell>
                    <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">
                      {horario.observacao || "—"}
                    </TableCell>
                    <TableCell>
                      <Switch
                        checked={horario.ativo ?? false}
                        onCheckedChange={() =>
                          toggleAtivo({ id: horario.id, ativo: !horario.ativo })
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
                            <Link to={`/admin/horarios/${horario.id}`}>
                              <Pencil className="mr-2 h-4 w-4" />
                              Editar
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            className="text-destructive focus:text-destructive"
                            onClick={() => setDeleteId(horario.id)}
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
            <AlertDialogTitle>Eliminar horário?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação não pode ser desfeita. O horário será permanentemente removido.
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
