"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, FileText, Users, BarChart3, UserCog, ClipboardCheck } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/hooks/use-auth"
import { useEffect, useState } from "react"
import { apiClient } from "@/lib/api-client" // Declared apiClient here

export default function DashboardPage() {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    eventos: 0,
    submissoes: 0,
    avaliacoes: 0,
    atribuicoes: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [eventosRes, submissoesRes, avaliacoesRes, atribuicoesRes] = await Promise.all([
          apiClient.get("/eventos"),
          apiClient.get("/submissoes"),
          apiClient.get("/avaliacoes"),
          apiClient.get("/atribuicoes"),
        ])

        setStats({
          eventos: eventosRes.data.length,
          submissoes: submissoesRes.data.length,
          avaliacoes: avaliacoesRes.data.length,
          atribuicoes: atribuicoesRes.data.length,
        })
      } catch (error) {
        console.log("[v0] Error fetching stats:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Bem-vindo, {user?.nome || "Usuário"}! ({user?.role.toLowerCase()})
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6 mb-8">
        <Link href="/eventos">
          <Card className="hover:border-primary/40 transition-colors cursor-pointer">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Eventos</CardTitle>
              <Calendar className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.eventos}</div>
              <p className="text-xs text-muted-foreground">Cadastrados</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/submissoes">
          <Card className="hover:border-primary/40 transition-colors cursor-pointer">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Submissões</CardTitle>
              <FileText className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.submissoes}</div>
              <p className="text-xs text-muted-foreground">Total</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/avaliacoes">
          <Card className="hover:border-primary/40 transition-colors cursor-pointer">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Avaliações</CardTitle>
              <ClipboardCheck className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.avaliacoes}</div>
              <p className="text-xs text-muted-foreground">Atribuídas</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/atribuicoes">
          <Card className="hover:border-primary/40 transition-colors cursor-pointer">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Atribuições</CardTitle>
              <UserCog className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.atribuicoes}</div>
              <p className="text-xs text-muted-foreground">Ativas</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/relatorios">
          <Card className="hover:border-primary/40 transition-colors cursor-pointer">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Relatórios</CardTitle>
              <BarChart3 className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8.4</div>
              <p className="text-xs text-muted-foreground">Média geral</p>
            </CardContent>
          </Card>
        </Link>

        <Card className="hover:border-primary/40 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Usuários</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">234</div>
            <p className="text-xs text-muted-foreground">Cadastrados</p>
          </CardContent>
        </Card>
      </div>

      {!loading && (
        <Card>
          <CardHeader>
            <CardTitle>Ações Rápidas</CardTitle>
          </CardHeader>
          <CardContent className="flex gap-2">
            <Link href="/eventos/novo">
              <Button>Novo Evento</Button>
            </Link>
            <Link href="/submissoes/nova">
              <Button variant="outline">Nova Submissão</Button>
            </Link>
            <Link href="/relatorios">
              <Button variant="outline">Ver Relatórios</Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
