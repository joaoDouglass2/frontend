"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Upload, FileText, Clock, CheckCircle, XCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { useEffect, useState } from "react"
import { apiClient } from "@/lib/api-client"

export default function SubmissoesPage() {
  const [submissoes, setSubmissoes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSubmissoes = async () => {
      try {
        const response = await apiClient.get("/submissoes")
        setSubmissoes(response.data)
      } catch (error) {
        console.log("[v0] Error fetching submissoes:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchSubmissoes()
  }, [])

  const getStatusBadge = (status: string) => {
    const config: Record<
      string,
      { label: string; icon: any; variant: "default" | "secondary" | "destructive" | "outline" }
    > = {
      PENDENTE: { label: "Pendente", icon: Clock, variant: "secondary" },
      EM_AVALIACAO: { label: "Em Avaliação", icon: FileText, variant: "default" },
      AVALIADA: { label: "Avaliada", icon: CheckCircle, variant: "outline" },
      REJEITADA: { label: "Rejeitada", icon: XCircle, variant: "destructive" },
    }
    const item = config[status] || config.PENDENTE
    const Icon = item.icon
    return (
      <Badge variant={item.variant} className="flex items-center gap-1 w-fit">
        <Icon className="h-3 w-3" />
        {item.label}
      </Badge>
    )
  }

  if (loading) {
    return <div className="p-8">Carregando...</div>
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Submissões</h1>
          <p className="text-muted-foreground mt-1">Envie e acompanhe seus trabalhos acadêmicos</p>
        </div>
        <Link href="/submissoes/nova">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nova Submissão
          </Button>
        </Link>
      </div>

      <div className="grid gap-6">
        {submissoes.map((submissao: any) => (
          <Card key={submissao.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-xl mb-1">{submissao.titulo}</CardTitle>
                  <p className="text-sm text-muted-foreground">{submissao.evento?.titulo}</p>
                </div>
                {getStatusBadge(submissao.status)}
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Data de Submissão</p>
                  <p className="text-sm font-medium">{new Date(submissao.dataSubmissao).toLocaleDateString("pt-BR")}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Arquivo</p>
                  <p className="text-sm font-medium flex items-center gap-1">
                    <FileText className="h-3 w-3" />
                    {submissao.arquivo || "Sem arquivo"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Nota Final</p>
                  <p className="text-sm font-medium">
                    {submissao.notaFinal ? (
                      <span className="text-primary font-bold">{submissao.notaFinal.toFixed(1)}</span>
                    ) : (
                      <span className="text-muted-foreground">Aguardando</span>
                    )}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Status</p>
                  <p className="text-sm font-medium">{submissao.status.replace("_", " ")}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Link href={`/submissoes/${submissao.id}`}>
                  <Button variant="outline" size="sm">
                    <Upload className="h-3 w-3 mr-1" />
                    Ver Detalhes
                  </Button>
                </Link>
                {submissao.status === "AVALIADA" && (
                  <Link href={`/submissoes/${submissao.id}#avaliacoes`}>
                    <Button variant="outline" size="sm">
                      Ver Avaliações
                    </Button>
                  </Link>
                )}
                {submissao.status === "PENDENTE" && (
                  <Link href={`/submissoes/${submissao.id}/editar`}>
                    <Button variant="outline" size="sm">
                      Editar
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
