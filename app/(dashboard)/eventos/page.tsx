"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Calendar, Users, FileText } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { useEffect, useState } from "react"
import { apiClient } from "@/lib/api-client"

export default function EventosPage() {
  const [eventos, setEventos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchEventos = async () => {
      try {
        const response = await apiClient.get("/eventos")
        setEventos(response.data)
      } catch (error) {
        console.log("[v0] Error fetching eventos:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchEventos()
  }, [])

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
      ATIVO: { label: "Ativo", variant: "default" },
      EM_AVALIACAO: { label: "Em Avaliação", variant: "secondary" },
      ENCERRADO: { label: "Encerrado", variant: "outline" },
    }
    const config = variants[status] || variants.ATIVO
    return <Badge variant={config.variant}>{config.label}</Badge>
  }

  if (loading) {
    return <div className="p-8">Carregando...</div>
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Eventos</h1>
          <p className="text-muted-foreground mt-1">Gerencie eventos acadêmicos e avaliações</p>
        </div>
        <Link href="/eventos/novo">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Novo Evento
          </Button>
        </Link>
      </div>

      <div className="grid gap-6">
        {eventos.map((evento: any) => (
          <Card key={evento.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-xl mb-2">{evento.titulo}</CardTitle>
                  <p className="text-sm text-muted-foreground">{evento.descricao}</p>
                </div>
                {getStatusBadge(evento.status)}
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Início</p>
                    <p className="text-sm font-medium">{new Date(evento.dataInicio).toLocaleDateString("pt-BR")}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Fim</p>
                    <p className="text-sm font-medium">{new Date(evento.dataFim).toLocaleDateString("pt-BR")}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Submissões</p>
                    <p className="text-sm font-medium">{evento._count?.submissoes || 0}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Avaliadores</p>
                    <p className="text-sm font-medium">{evento._count?.atribuicoes || 0}</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Link href={`/eventos/${evento.id}`}>
                  <Button variant="outline" size="sm">
                    Ver Detalhes
                  </Button>
                </Link>
                <Link href={`/eventos/${evento.id}/editar`}>
                  <Button variant="outline" size="sm">
                    Editar
                  </Button>
                </Link>
                <Link href={`/eventos/${evento.id}/submissoes`}>
                  <Button variant="outline" size="sm">
                    Submissões
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
