import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { format } from "date-fns";
import { pt } from "date-fns/locale";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  Trash2,
  MessageSquare,
  MailOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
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
import { useMensagem, useMensagens } from "@/hooks/useMensagens";

export default function MensagemDetalhe() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: mensagem, isLoading } = useMensagem(id);
  const { toggleLida, deleteMensagem, isDeleting } = useMensagens();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [markedAsRead, setMarkedAsRead] = useState(false);

  // Auto-mark as read
  useEffect(() => {
    if (mensagem && !mensagem.lida && !markedAsRead) {
      setMarkedAsRead(true);
      toggleLida({ id: mensagem.id, lida: true });
    }
  }, [mensagem, markedAsRead, toggleLida]);

  const handleDelete = async () => {
    if (!id) return;
    await deleteMensagem(id);
    navigate("/admin/mensagens");
  };

  const handleToggleLida = async () => {
    if (!mensagem) return;
    await toggleLida({ id: mensagem.id, lida: !mensagem.lida });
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
        <Skeleton className="h-[300px]" />
      </div>
    );
  }

  if (!mensagem) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <MessageSquare className="h-12 w-12 text-muted-foreground" />
        <p className="mt-4 text-muted-foreground">Mensagem não encontrada</p>
        <Button variant="outline" className="mt-4" onClick={() => navigate("/admin/mensagens")}>
          Voltar à lista
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/admin/mensagens")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="font-serif text-2xl font-semibold text-foreground">{mensagem.assunto}</h1>
              <Badge variant={mensagem.lida ? "secondary" : "default"}>
                {mensagem.lida ? "Lida" : "Nova"}
              </Badge>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              Recebida em{" "}
              {format(new Date(mensagem.created_at), "d 'de' MMMM 'de' yyyy 'às' HH:mm", { locale: pt })}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleToggleLida}>
            {mensagem.lida ? (
              <><Mail className="mr-2 h-4 w-4" />Marcar não lida</>
            ) : (
              <><MailOpen className="mr-2 h-4 w-4" />Marcar lida</>
            )}
          </Button>
          <Button variant="destructive" size="sm" onClick={() => setShowDeleteDialog(true)}>
            <Trash2 className="mr-2 h-4 w-4" />
            Eliminar
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Message Content */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Mensagem
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap text-foreground">{mensagem.mensagem}</p>
          </CardContent>
        </Card>

        {/* Contact Info */}
        <Card>
          <CardHeader>
            <CardTitle>Dados de Contacto</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
              <User className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Nome</p>
                <p className="font-medium">{mensagem.nome}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
              <Mail className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Email</p>
                <a href={`mailto:${mensagem.email}`} className="font-medium text-primary hover:underline">
                  {mensagem.email}
                </a>
              </div>
            </div>
            {mensagem.telefone && (
              <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
                <Phone className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Telefone</p>
                  <a href={`tel:${mensagem.telefone}`} className="font-medium text-primary hover:underline">
                    {mensagem.telefone}
                  </a>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Delete Confirmation */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Eliminar mensagem?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação é irreversível. A mensagem será permanentemente eliminada.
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
