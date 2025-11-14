"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { UserPlus, Users, FileText, CheckCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function AtribuicoesPage() {
  const atribuicoes = [
    {
      id: 1,
      submissao: "Sistema de Gestão Acadêmica",
      estudante: "João Silva",
      evento: "Avaliação TCC 2024.1",
      avaliadores: [
        { nome: "Prof. Carlos Lima", status: "CONCLUIDA" },
        { nome: "Prof. Ana Paula", status: "CONCLUIDA" },
        { nome: "Prof. Roberto Souza", status: "PENDENTE" },
      ],
    },
    {
      id: 2,
      submissao: "Aplicativo Mobile para Educação",
      estudante: "Maria Santos",
      evento: "Projeto Integrador 2024",
      avaliadores: [
        { nome: "Prof. Fernanda Costa", status: "EM_ANDAMENTO" },
        { nome: "Prof. Paulo Mendes", status: "PENDENTE" },
        { nome: "Prof. Juliana Rocha", status: "PENDENTE" },
      ],
    },
    {
      id: 3,
      submissao: "Plataforma de E-learning",
      estudante: "Pedro Costa",
      evento: "Trabalho Final 2024",
      avaliadores: [],
    },
  ]

  const getStatusBadge = (status: string) => {
    const config: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
      PENDENTE: { label: "Pendente", variant: "secondary" },
      EM_ANDAMENTO: { label: "Em Andamento", variant: "default" },
      CONCLUIDA: { label: "Concluída", variant: "outline" },
    }
    const item = config[status] || config.PENDENTE
    return (
      <Badge variant={item.variant} className="text-xs">
        {item.label}
      </Badge>
    )
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Atribuições</h1>
          <p className="text-muted-foreground mt-1">Gerencie a atribuição de avaliadores às submissões</p>
        </div>
      </div>

      <div className="grid gap-6">
        {atribuicoes.map((atribuicao) => (
          <Card key={atribuicao.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-xl mb-1">{atribuicao.submissao}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Estudante: {atribuicao.estudante} • {atribuicao.evento}
                  </p>
                </div>
                <Badge variant={atribuicao.avaliadores.length === 3 ? "outline" : "secondary"}>
                  <Users className="h-3 w-3 mr-1" />
                  {atribuicao.avaliadores.length}/3 Avaliadores
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              {atribuicao.avaliadores.length > 0 ? (
                <div className="space-y-3 mb-4">
                  <p className="text-sm font-medium">Avaliadores Atribuídos:</p>
                  {atribuicao.avaliadores.map((avaliador, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <Users className="h-4 w-4 text-primary" />
                        </div>
                        <span className="font-medium">{avaliador.nome}</span>
                      </div>
                      {getStatusBadge(avaliador.status)}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 border rounded-lg border-dashed mb-4">
                  <Users className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Nenhum avaliador atribuído</p>
                </div>
              )}
              <div className="flex gap-2">
                <Button size="sm">
                  <UserPlus className="h-3 w-3 mr-1" />
                  Atribuir Avaliador
                </Button>
                <Button variant="outline" size="sm">
                  <FileText className="h-3 w-3 mr-1" />
                  Ver Submissão
                </Button>
                {atribuicao.avaliadores.length === 3 &&
                  atribuicao.avaliadores.every((a) => a.status === "CONCLUIDA") && (
                    <Button variant="outline" size="sm">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Ver Resultado Final
                    </Button>
                  )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
