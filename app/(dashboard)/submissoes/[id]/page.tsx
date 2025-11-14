import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Download, FileText, User, Calendar, Star } from "lucide-react"
import Link from "next/link"

export default function SubmissaoDetalhes({ params }: { params: { id: string } }) {
  // Dados mockados
  const submissao = {
    id: params.id,
    titulo: "Inteligência Artificial na Educação",
    resumo: "Este trabalho explora o uso de IA para personalizar o aprendizado e melhorar resultados educacionais.",
    autor: "João Silva",
    email: "joao.silva@universidade.edu.br",
    evento: "Simpósio de Tecnologia 2024",
    dataSubmissao: "2024-02-15",
    status: "EM_AVALIACAO",
    arquivo: "trabalho_ia_educacao.pdf",
    notaFinal: null,
  }

  const avaliacoes = [
    { avaliador: "Dr. Carlos Mendes", nota: 8.5, status: "CONCLUIDA", data: "2024-02-20" },
    { avaliador: "Dra. Ana Paula", nota: 9.0, status: "CONCLUIDA", data: "2024-02-22" },
    { avaliador: "Prof. Roberto Lima", nota: null, status: "PENDENTE", data: null },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/submissoes">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold">{submissao.titulo}</h1>
          <p className="text-muted-foreground">Submissão #{submissao.id}</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Detalhes da Submissão</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Resumo</p>
              <p>{submissao.resumo}</p>
            </div>

            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Autor</p>
                <p className="font-medium">{submissao.autor}</p>
                <p className="text-sm text-muted-foreground">{submissao.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Data de Submissão</p>
                <p className="font-medium">{submissao.dataSubmissao}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Evento</p>
                <p className="font-medium">{submissao.evento}</p>
              </div>
            </div>

            <div className="pt-4">
              <Button className="w-full">
                <Download className="h-4 w-4 mr-2" />
                Baixar Arquivo ({submissao.arquivo})
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Status Atual</p>
              <Badge variant="secondary" className="text-base">
                {submissao.status.replace("_", " ")}
              </Badge>
            </div>

            {submissao.notaFinal && (
              <div className="p-4 bg-primary/10 rounded-lg text-center">
                <Star className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="text-sm text-muted-foreground">Nota Final</p>
                <p className="text-3xl font-bold text-primary">{submissao.notaFinal}</p>
              </div>
            )}

            <div className="pt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Avaliações</span>
                <span className="font-medium">2/3 concluídas</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: "66%" }} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Avaliações</CardTitle>
          <CardDescription>Progresso das avaliações desta submissão</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {avaliacoes.map((aval, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">{aval.avaliador}</p>
                  <p className="text-sm text-muted-foreground">
                    {aval.data ? `Avaliado em ${aval.data}` : "Aguardando avaliação"}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  {aval.nota && (
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">{aval.nota}</p>
                      <p className="text-xs text-muted-foreground">Nota</p>
                    </div>
                  )}
                  <Badge variant={aval.status === "CONCLUIDA" ? "default" : "outline"}>{aval.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
