"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Clock, CheckCircle, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { useEffect, useState } from "react"
import { apiClient } from "@/lib/api-client"

export default function AvaliacoesPage() {
  const [avaliacoes, setAvaliacoes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAvaliacoes = async () => {
      try {
        const response = await apiClient.get("/avaliacoes")
        setAvaliacoes(response.data)
      } catch (error) {
        console.log("[v0] Error fetching avaliacoes:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchAvaliacoes()
  }, [])

  const getStatusBadge = (status: string) => {
    const config: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
      PENDENTE: { label: "Pendente", variant: "secondary" },
      EM_ANDAMENTO: { label: "Em Andamento", variant: "default" },
      CONCLUIDA: { label: "Concluída", variant: "outline" },
    }
    const item = config[status] || config.PENDENTE
    return <Badge variant={item.variant}>{item.label}</Badge>
  }

  if (loading) {
    return <div className="p-8">Carregando...</div>
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Avaliações</h1>
          <p className="text-muted-foreground mt-1">Avalie trabalhos acadêmicos atribuídos a você</p>
        </div>
      </div>

      <div className="grid gap-6">
        {avaliacoes.map((avaliacao: any) => (
          <Card key={avaliacao.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-xl mb-1">{avaliacao.submissao?.titulo}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Estudante: {avaliacao.submissao?.usuario?.nome} • {avaliacao.submissao?.evento?.titulo}
                  </p>
                </div>
                {getStatusBadge(avaliacao.status)}
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Data de Atribuição</p>
                  <p className="text-sm font-medium">
                    {new Date(avaliacao.dataAtribuicao).toLocaleDateString("pt-BR")}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Status</p>
                  <p className="text-sm font-medium">{avaliacao.status.replace("_", " ")}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Nota Atribuída</p>
                  <p className="text-sm font-medium">
                    {avaliacao.nota ? (
                      <span className="text-primary font-bold flex items-center gap-1">
                        <Star className="h-3 w-3 fill-primary" />
                        {avaliacao.nota.toFixed(1)}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">Não avaliado</span>
                    )}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Prazo</p>
                  <p className="text-sm font-medium flex items-center gap-1">
                    <Clock className="h-3 w-3" />7 dias
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Link href={`/submissoes/${avaliacao.submissaoId}`}>
                  <Button variant="outline" size="sm">
                    <FileText className="h-3 w-3 mr-1" />
                    Ver Trabalho
                  </Button>
                </Link>
                {avaliacao.status === "PENDENTE" && (
                  <Link href={`/avaliacoes/${avaliacao.id}`}>
                    <Button size="sm">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Iniciar Avaliação
                    </Button>
                  </Link>
                )}
                {avaliacao.status === "EM_ANDAMENTO" && (
                  <Link href={`/avaliacoes/${avaliacao.id}`}>
                    <Button size="sm">Continuar Avaliação</Button>
                  </Link>
                )}
                {avaliacao.status === "CONCLUIDA" && (
                  <Link href={`/avaliacoes/${avaliacao.id}`}>
                    <Button variant="outline" size="sm">
                      Ver Avaliação
                    </Button>
                  </Link>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
