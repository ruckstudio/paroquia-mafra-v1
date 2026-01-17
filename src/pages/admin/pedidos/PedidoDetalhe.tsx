import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { format } from "date-fns";
import { pt } from "date-fns/locale";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  FileText,
  Save,
  Trash2,
  Clock,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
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
import {
  usePedido,
  usePedidos,
  EstadoPedido,
  TIPO_LABELS,
  ESTADO_LABELS,
  ESTADO_COLORS,
  PedidoDados,
} from "@/hooks/usePedidos";
import { cn } from "@/lib/utils";

const ESTADOS: EstadoPedido[] = ["pendente", "em_analise", "aprovado", "rejeitado", "concluido"];

// Field configurations for each type
const FIELD_CONFIG: Record<string, { label: string; icon: typeof User }[]> = {
  batismo: [
    { label: "Nome da Criança", icon: User },
    { label: "Data de Nascimento da Criança", icon: Calendar },
    { label: "Nome do Pai", icon: User },
    { label: "Nome da Mãe", icon: User },
    { label: "Nome do Padrinho", icon: User },
    { label: "Nome da Madrinha", icon: User },
  ],
  casamento: [
    { label: "Nome do Noivo", icon: User },
    { label: "Nome da Noiva", icon: User },
    { label: "Data Pretendida", icon: Calendar },
  ],
  catequese: [
    { label: "Nome", icon: User },
    { label: "Data de Nascimento", icon: Calendar },
    { label: "Ano de Catequese", icon: FileText },
  ],
  voluntariado: [
    { label: "Nome", icon: User },
    { label: "Área de Interesse", icon: FileText },
    { label: "Disponibilidade", icon: Clock },
    { label: "Experiência", icon: FileText },
  ],
};

export default function PedidoDetalhe() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: pedido, isLoading } = usePedido(id);
  const { updatePedido, deletePedido, isUpdating, isDeleting } = usePedidos();

  const [estado, setEstado] = useState<EstadoPedido | null>(null);
  const [dataAgendada, setDataAgendada] = useState<Date | undefined>(undefined);
  const [notasInternas, setNotasInternas] = useState<string>("");
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  // Initialize form values when pedido loads
  useState(() => {
    if (pedido) {
      setEstado(pedido.estado as EstadoPedido);
      setDataAgendada(pedido.data_agendada ? new Date(pedido.data_agendada) : undefined);
      setNotasInternas(pedido.notas_internas || "");
    }
  });

  // Update form when pedido changes
  if (pedido && estado === null) {
    setEstado(pedido.estado as EstadoPedido);
    if (pedido.data_agendada) {
      setDataAgendada(new Date(pedido.data_agendada));
    }
    setNotasInternas(pedido.notas_internas || "");
  }

  const handleSave = async () => {
    if (!id || !estado) return;

    await updatePedido({
      id,
      estado,
      data_agendada: dataAgendada?.toISOString().split("T")[0] || null,
      notas_internas: notasInternas || null,
    });

    setHasChanges(false);
  };

  const handleDelete = async () => {
    if (!id) return;
    await deletePedido(id);
    navigate("/admin/pedidos");
  };

  const handleFieldChange = () => {
    setHasChanges(true);
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Skeleton className="h-10 w-10" />
          <div>
            <Skeleton className="h-7 w-48" />
            <Skeleton className="mt-1 h-4 w-32" />
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          <Skeleton className="h-[400px] lg:col-span-2" />
          <Skeleton className="h-[400px]" />
        </div>
      </div>
    );
  }

  if (!pedido) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <FileText className="h-12 w-12 text-muted-foreground" />
        <p className="mt-4 text-muted-foreground">Pedido não encontrado</p>
        <Button
          variant="outline"
          className="mt-4"
          onClick={() => navigate("/admin/pedidos")}
        >
          Voltar à lista
        </Button>
      </div>
    );
  }

  const dados = pedido.dados as PedidoDados;
  const estadoColor = ESTADO_COLORS[estado || "pendente"];

  // Render data fields based on type
  const renderDadosFields = () => {
    const fields: { label: string; value: string | undefined; icon: typeof User }[] = [];

    switch (pedido.tipo) {
      case "batismo":
        fields.push(
          { label: "Nome da Criança", value: dados.nome_crianca, icon: User },
          { label: "Data de Nascimento", value: dados.data_nascimento_crianca, icon: Calendar },
          { label: "Nome do Pai", value: dados.nome_pai, icon: User },
          { label: "Nome da Mãe", value: dados.nome_mae, icon: User },
          { label: "Padrinho", value: dados.nome_padrinho, icon: User },
          { label: "Madrinha", value: dados.nome_madrinha, icon: User }
        );
        break;
      case "casamento":
        fields.push(
          { label: "Nome do Noivo", value: dados.nome_noivo, icon: User },
          { label: "Nome da Noiva", value: dados.nome_noiva, icon: User },
          { label: "Data Pretendida", value: dados.data_casamento_pretendida, icon: Calendar }
        );
        break;
      case "catequese":
        fields.push(
          { label: "Nome", value: dados.nome, icon: User },
          { label: "Data de Nascimento", value: dados.data_nascimento, icon: Calendar },
          { label: "Ano de Catequese", value: dados.ano_catequese, icon: FileText }
        );
        break;
      case "voluntariado":
        fields.push(
          { label: "Nome", value: dados.nome, icon: User },
          { label: "Área de Interesse", value: dados.area_interesse, icon: FileText },
          { label: "Disponibilidade", value: dados.disponibilidade, icon: Clock },
          { label: "Experiência", value: dados.experiencia, icon: FileText }
        );
        break;
    }

    return fields.filter((f) => f.value);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/admin/pedidos")}
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="font-serif text-2xl font-semibold text-foreground">
                Pedido {pedido.numero_pedido || "#" + pedido.id.slice(0, 8)}
              </h1>
              <Badge variant="outline">{TIPO_LABELS[pedido.tipo]}</Badge>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              Submetido em{" "}
              {format(new Date(pedido.created_at!), "d 'de' MMMM 'de' yyyy 'às' HH:mm", {
                locale: pt,
              })}
            </p>
          </div>
        </div>
        <Button
          variant="destructive"
          size="sm"
          onClick={() => setShowDeleteDialog(true)}
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Eliminar
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content - Left Column */}
        <div className="space-y-6 lg:col-span-2">
          {/* Request Data */}
          <Card>
            <CardHeader>
              <CardTitle>Dados do Pedido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Contact Info */}
              <div className="grid gap-4 sm:grid-cols-2">
                {dados.email && (
                  <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
                    <Mail className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Email</p>
                      <a
                        href={`mailto:${dados.email}`}
                        className="font-medium text-primary hover:underline"
                      >
                        {dados.email}
                      </a>
                    </div>
                  </div>
                )}
                {dados.telefone && (
                  <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
                    <Phone className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Telefone</p>
                      <a
                        href={`tel:${dados.telefone}`}
                        className="font-medium text-primary hover:underline"
                      >
                        {dados.telefone}
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {dados.morada && (
                <div className="flex items-start gap-3 rounded-lg bg-muted/50 p-3">
                  <MapPin className="mt-0.5 h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Morada</p>
                    <p className="font-medium">{dados.morada}</p>
                  </div>
                </div>
              )}

              <Separator />

              {/* Type-specific fields */}
              <div className="grid gap-4 sm:grid-cols-2">
                {renderDadosFields().map((field, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <field.icon className="mt-0.5 h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">{field.label}</p>
                      <p className="font-medium">{field.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Data pretendida if exists */}
              {pedido.data_pretendida && (
                <>
                  <Separator />
                  <div className="flex items-center gap-3 rounded-lg border border-accent/30 bg-accent/10 p-3">
                    <Calendar className="h-5 w-5 text-accent" />
                    <div>
                      <p className="text-xs text-muted-foreground">Data Pretendida</p>
                      <p className="font-medium">
                        {format(new Date(pedido.data_pretendida), "d 'de' MMMM 'de' yyyy", {
                          locale: pt,
                        })}
                      </p>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Internal Notes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Notas Internas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Adicione notas internas sobre este pedido..."
                value={notasInternas}
                onChange={(e) => {
                  setNotasInternas(e.target.value);
                  handleFieldChange();
                }}
                className="min-h-[120px]"
              />
              <p className="mt-2 text-xs text-muted-foreground">
                Estas notas são visíveis apenas para a equipa administrativa.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Management */}
        <div className="space-y-6">
          {/* Status Card */}
          <Card>
            <CardHeader>
              <CardTitle>Gestão do Pedido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Estado */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Estado</label>
                <Select
                  value={estado || undefined}
                  onValueChange={(v) => {
                    setEstado(v as EstadoPedido);
                    handleFieldChange();
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ESTADOS.map((e) => {
                      const color = ESTADO_COLORS[e];
                      return (
                        <SelectItem key={e} value={e}>
                          <span className={`flex items-center gap-2 ${color.text}`}>
                            <span className={`h-2 w-2 rounded-full ${color.bg}`} />
                            {ESTADO_LABELS[e]}
                          </span>
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              </div>

              {/* Data Agendada */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Data Agendada</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !dataAgendada && "text-muted-foreground"
                      )}
                    >
                      <Calendar className="mr-2 h-4 w-4" />
                      {dataAgendada ? (
                        format(dataAgendada, "PPP", { locale: pt })
                      ) : (
                        "Selecionar data"
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <CalendarComponent
                      mode="single"
                      selected={dataAgendada}
                      onSelect={(date) => {
                        setDataAgendada(date);
                        handleFieldChange();
                      }}
                      locale={pt}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <Separator />

              {/* Save Button */}
              <Button
                onClick={handleSave}
                disabled={!hasChanges || isUpdating}
                className="w-full"
              >
                <Save className="mr-2 h-4 w-4" />
                {isUpdating ? "A guardar..." : "Guardar Alterações"}
              </Button>
            </CardContent>
          </Card>

          {/* Timeline / History (placeholder) */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Histórico
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <div className="flex-1 w-px bg-border" />
                  </div>
                  <div className="pb-4">
                    <p className="text-sm font-medium">Pedido criado</p>
                    <p className="text-xs text-muted-foreground">
                      {format(new Date(pedido.created_at!), "d/MM/yyyy HH:mm")}
                    </p>
                  </div>
                </div>
                {pedido.updated_at && pedido.updated_at !== pedido.created_at && (
                  <div className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="h-2 w-2 rounded-full bg-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Última atualização</p>
                      <p className="text-xs text-muted-foreground">
                        {format(new Date(pedido.updated_at), "d/MM/yyyy HH:mm")}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Delete Confirmation */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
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
