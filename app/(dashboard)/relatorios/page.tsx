"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, TrendingUp, Users, FileText, Award, Calendar } from "lucide-react"

export default function RelatoriosPage() {
  const estatisticas = [
    { label: "Total de Eventos", valor: "12", icone: Calendar, cor: "text-blue-600" },
    { label: "Total de Submissões", valor: "156", icone: FileText, cor: "text-green-600" },
    { label: "Avaliadores Ativos", valor: "45", icone: Users, cor: "text-purple-600" },
    { label: "Média Geral", valor: "8.4", icone: Award, cor: "text-yellow-600" },
  ]

  const eventosPorStatus = [
    { status: "Ativos", quantidade: 3, percentual: 25 },
    { status: "Em Avaliação", quantidade: 5, percentual: 42 },
    { status: "Encerrados", quantidade: 4, percentual: 33 },
  ]

  const topSubmissoes = [
    { titulo: "Sistema de IA para Diagnóstico Médico", nota: 9.8, estudante: "Ana Carolina" },
    { titulo: "Blockchain para Gestão de Documentos", nota: 9.6, estudante: "Ricardo Alves" },
    { titulo: "App de Realidade Aumentada Educacional", nota: 9.5, estudante: "Juliana Martins" },
    { titulo: "Plataforma de IoT para Smart Cities", nota: 9.4, estudante: "Fernando Lima" },
    { titulo: "Sistema de Recomendação com ML", nota: 9.3, estudante: "Camila Souza" },
  ]

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Relatórios</h1>
        <p className="text-muted-foreground mt-1">Visualize estatísticas e resultados do sistema</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        {estatisticas.map((stat, idx) => {
          const Icon = stat.icone
          return (
            <Card key={idx}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                <Icon className={`h-4 w-4 ${stat.cor}`} />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stat.valor}</div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2 mb-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Eventos por Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {eventosPorStatus.map((item, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{item.status}</span>
                    <span className="text-sm text-muted-foreground">
                      {item.quantidade} ({item.percentual}%)
                    </span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all"
                      style={{ width: `${item.percentual}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Desempenho Geral
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <span className="text-sm">Taxa de Conclusão</span>
                <span className="text-lg font-bold text-green-600">87%</span>
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <span className="text-sm">Tempo Médio de Avaliação</span>
                <span className="text-lg font-bold text-blue-600">5 dias</span>
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <span className="text-sm">Satisfação dos Avaliadores</span>
                <span className="text-lg font-bold text-purple-600">4.6/5</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5" />
            Top 5 Melhores Submissões
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {topSubmissoes.map((submissao, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-4 border rounded-lg hover:border-primary/40 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary/10 text-primary font-bold">
                    {idx + 1}
                  </div>
                  <div>
                    <p className="font-medium">{submissao.titulo}</p>
                    <p className="text-sm text-muted-foreground">{submissao.estudante}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary">{submissao.nota}</p>
                  <p className="text-xs text-muted-foreground">Nota Final</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
