import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Users, FileText, ArrowLeft, Edit, Trash2 } from "lucide-react"
import Link from "next/link"

export default function EventoDetalhes({ params }: { params: { id: string } }) {
  // Dados mockados - substituir por dados reais do banco
  const evento = {
    id: params.id,
    titulo: "Simpósio de Tecnologia 2024",
    descricao: "Evento anual para apresentação de trabalhos acadêmicos na área de tecnologia e inovação.",
    dataInicio: "2024-03-15",
    dataFim: "2024-03-20",
    dataLimiteSubmissao: "2024-02-28",
    status: "ATIVO",
    totalSubmissoes: 45,
    totalAvaliadores: 12,
    metodoAvaliacao: "Avaliação por Critérios Ponderados",
  }

  const submissoes = [
    { id: 1, titulo: "Inteligência Artificial na Educação", autor: "João Silva", status: "EM_AVALIACAO" },
    { id: 2, titulo: "Blockchain e Segurança", autor: "Maria Santos", status: "APROVADO" },
    { id: 3, titulo: "IoT em Cidades Inteligentes", autor: "Pedro Costa", status: "PENDENTE" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/eventos">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">{evento.titulo}</h1>
            <p className="text-muted-foreground">ID: {evento.id}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Editar
          </Button>
          <Button variant="destructive">
            <Trash2 className="h-4 w-4 mr-2" />
            Excluir
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Informações do Evento</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Descrição</p>
              <p>{evento.descricao}</p>
            </div>

            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Período do Evento</p>
                <p className="font-medium">
                  {evento.dataInicio} até {evento.dataFim}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Prazo de Submissão</p>
                <p className="font-medium">{evento.dataLimiteSubmissao}</p>
              </div>
            </div>

            <div>
              <p className="text-sm text-muted-foreground mb-1">Status</p>
              <Badge variant={evento.status === "ATIVO" ? "default" : "secondary"}>{evento.status}</Badge>
            </div>

            <div>
              <p className="text-sm text-muted-foreground mb-1">Método de Avaliação</p>
              <p className="font-medium">{evento.metodoAvaliacao}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Estatísticas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-3">
                <FileText className="h-8 w-8 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Total de Submissões</p>
                  <p className="text-2xl font-bold">{evento.totalSubmissoes}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-3">
                <Users className="h-8 w-8 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Avaliadores Ativos</p>
                  <p className="text-2xl font-bold">{evento.totalAvaliadores}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-4">
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <p className="text-2xl font-bold text-green-600">12</p>
                <p className="text-xs text-muted-foreground">Aprovados</p>
              </div>
              <div className="text-center p-3 bg-yellow-50 rounded-lg">
                <p className="text-2xl font-bold text-yellow-600">28</p>
                <p className="text-xs text-muted-foreground">Em Avaliação</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-gray-600">5</p>
                <p className="text-xs text-muted-foreground">Pendentes</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Submissões Recentes</CardTitle>
          <CardDescription>Últimas submissões para este evento</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {submissoes.map((sub) => (
              <Link key={sub.id} href={`/submissoes/${sub.id}`}>
                <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted transition-colors">
                  <div>
                    <p className="font-medium">{sub.titulo}</p>
                    <p className="text-sm text-muted-foreground">Por {sub.autor}</p>
                  </div>
                  <Badge
                    variant={
                      sub.status === "APROVADO" ? "default" : sub.status === "EM_AVALIACAO" ? "secondary" : "outline"
                    }
                  >
                    {sub.status.replace("_", " ")}
                  </Badge>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
