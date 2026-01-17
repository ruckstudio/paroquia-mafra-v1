import { useState } from "react";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import { pt } from "date-fns/locale";
import {
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Trash2,
  FileText,
  User,
  Mail,
  Phone,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  usePedidos,
  TipoPedido,
  EstadoPedido,
  TIPO_LABELS,
  ESTADO_LABELS,
  ESTADO_COLORS,
  PedidoDados,
} from "@/hooks/usePedidos";

const TIPOS: TipoPedido[] = ["batismo", "casamento", "catequese", "voluntariado"];
const ESTADOS: EstadoPedido[] = ["pendente", "em_analise", "aprovado", "rejeitado", "concluido"];

export default function PedidosLista() {
  const [activeTab, setActiveTab] = useState<TipoPedido | "todos">("todos");
  const [estadoFilter, setEstadoFilter] = useState<EstadoPedido | "todos">("todos");
  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filters = {
    tipo: activeTab !== "todos" ? activeTab : undefined,
    estado: estadoFilter !== "todos" ? estadoFilter : undefined,
    search: search || undefined,
  };

  const { pedidos, isLoading, deletePedido, isDeleting, countsByType } = usePedidos(filters);

  const handleDelete = async () => {
    if (deleteId) {
      await deletePedido(deleteId);
      setDeleteId(null);
    }
  };

  const getNome = (dados: PedidoDados, tipo: string): string => {
    switch (tipo) {
      case "batismo":
        return dados.nome_crianca || dados.nome || "-";
      case "casamento":
        if (dados.nome_noivo && dados.nome_noiva) {
          return `${dados.nome_noivo} & ${dados.nome_noiva}`;
        }
        return dados.nome || "-";
      default:
        return dados.nome || "-";
    }
  };

  const getContacto = (dados: PedidoDados): { email?: string; telefone?: string } => {
    return {
      email: dados.email,
      telefone: dados.telefone,
    };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-serif text-2xl font-semibold text-foreground">
          Pedidos de Sacramentos
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Gerir pedidos de batismos, casamentos, catequese e voluntariado
        </p>
      </div>

      {/* Tabs by Type */}
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as TipoPedido | "todos")}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="todos">
            Todos
          </TabsTrigger>
          {TIPOS.map((tipo) => (
            <TabsTrigger key={tipo} value={tipo} className="gap-2">
              {TIPO_LABELS[tipo]}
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
                placeholder="Pesquisar por nome, email ou nº pedido..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select
              value={estadoFilter}
              onValueChange={(v) => setEstadoFilter(v as EstadoPedido | "todos")}
            >
              <SelectTrigger className="w-full sm:w-[180px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos os estados</SelectItem>
                {ESTADOS.map((estado) => (
                  <SelectItem key={estado} value={estado}>
                    {ESTADO_LABELS[estado]}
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
                  <TableHead className="w-[120px]">Nº Pedido</TableHead>
                  <TableHead>Nome</TableHead>
                  <TableHead className="hidden md:table-cell">Contacto</TableHead>
                  {activeTab === "todos" && (
                    <TableHead className="hidden lg:table-cell w-[120px]">Tipo</TableHead>
                  )}
                  <TableHead className="hidden sm:table-cell w-[100px]">Data</TableHead>
                  <TableHead className="w-[120px]">Estado</TableHead>
                  <TableHead className="w-[60px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                      <TableCell><Skeleton className="h-4 w-40" /></TableCell>
                      <TableCell className="hidden md:table-cell">
                        <Skeleton className="h-4 w-32" />
                      </TableCell>
                      {activeTab === "todos" && (
                        <TableCell className="hidden lg:table-cell">
                          <Skeleton className="h-5 w-20" />
                        </TableCell>
                      )}
                      <TableCell className="hidden sm:table-cell">
                        <Skeleton className="h-4 w-20" />
                      </TableCell>
                      <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                      <TableCell><Skeleton className="h-8 w-8" /></TableCell>
                    </TableRow>
                  ))
                ) : pedidos.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={activeTab === "todos" ? 7 : 6} className="h-32 text-center">
                      <div className="flex flex-col items-center gap-2 text-muted-foreground">
                        <FileText className="h-8 w-8" />
                        <p>Nenhum pedido encontrado</p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  pedidos.map((pedido) => {
                    const dados = pedido.dados as PedidoDados;
                    const contacto = getContacto(dados);
                    const estadoColor = ESTADO_COLORS[pedido.estado || "pendente"];

                    return (
                      <TableRow key={pedido.id}>
                        <TableCell className="font-mono text-sm">
                          {pedido.numero_pedido || "-"}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">
                              {getNome(dados, pedido.tipo)}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                            {contacto.email && (
                              <span className="flex items-center gap-1">
                                <Mail className="h-3 w-3" />
                                {contacto.email}
                              </span>
                            )}
                            {contacto.telefone && (
                              <span className="flex items-center gap-1">
                                <Phone className="h-3 w-3" />
                                {contacto.telefone}
                              </span>
                            )}
                          </div>
                        </TableCell>
                        {activeTab === "todos" && (
                          <TableCell className="hidden lg:table-cell">
                            <Badge variant="outline">
                              {TIPO_LABELS[pedido.tipo]}
                            </Badge>
                          </TableCell>
                        )}
                        <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {format(new Date(pedido.created_at!), "dd/MM/yy")}
                          </span>
                        </TableCell>
                        <TableCell>
                          <Badge className={`${estadoColor.bg} ${estadoColor.text} border-0`}>
                            {ESTADO_LABELS[pedido.estado || "pendente"]}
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
                                <Link to={`/admin/pedidos/${pedido.id}`}>
                                  <Eye className="mr-2 h-4 w-4" />
                                  Ver Detalhe
                                </Link>
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                className="text-destructive focus:text-destructive"
                                onClick={() => setDeleteId(pedido.id)}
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
        </TabsContent>
      </Tabs>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Eliminar pedido?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação é irreversível. O pedido será permanentemente eliminado.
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
