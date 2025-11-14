"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Download, Send } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function AvaliarSubmissao({ params }: { params: { id: string } }) {
  const [avaliacao, setAvaliacao] = useState({
    originalidade: 0,
    relevancia: 0,
    metodologia: 0,
    clareza: 0,
    parecer: "",
  })

  // Dados mockados da submissão
  const submissao = {
    id: params.id,
    titulo: "Inteligência Artificial na Educação",
    resumo: "Este trabalho explora o uso de IA para personalizar o aprendizado.",
    autor: "João Silva",
    arquivo: "trabalho_ia_educacao.pdf",
  }

  const criterios = [
    { nome: "originalidade", label: "Originalidade", peso: 25 },
    { nome: "relevancia", label: "Relevância", peso: 25 },
    { nome: "metodologia", label: "Metodologia", peso: 30 },
    { nome: "clareza", label: "Clareza", peso: 20 },
  ]

  const calcularNotaFinal = () => {
    const total = criterios.reduce((acc, crit) => {
      const nota = avaliacao[crit.nome as keyof typeof avaliacao] as number
      return acc + (nota * crit.peso) / 100
    }, 0)
    return total.toFixed(2)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Enviando avaliação:", { ...avaliacao, notaFinal: calcularNotaFinal() })
    // Aqui vai a lógica para salvar no banco
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/avaliacoes">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold">Avaliar Submissão</h1>
          <p className="text-muted-foreground">Avaliação #{params.id}</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Informações da Submissão</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Título</p>
              <p className="font-medium text-lg">{submissao.titulo}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Autor</p>
              <p>{submissao.autor}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Resumo</p>
              <p>{submissao.resumo}</p>
            </div>
            <Button variant="outline" className="w-full bg-transparent">
              <Download className="h-4 w-4 mr-2" />
              Baixar Trabalho Completo
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Nota Final</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center p-6 bg-primary/10 rounded-lg">
              <p className="text-sm text-muted-foreground mb-2">Nota Calculada</p>
              <p className="text-5xl font-bold text-primary">{calcularNotaFinal()}</p>
              <p className="text-sm text-muted-foreground mt-2">de 10.0</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Critérios de Avaliação</CardTitle>
            <CardDescription>Avalie cada critério de 0 a 10</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {criterios.map((crit) => (
              <div key={crit.nome} className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor={crit.nome}>
                    {crit.label} <span className="text-muted-foreground">({crit.peso}%)</span>
                  </Label>
                  <span className="text-2xl font-bold text-primary">
                    {avaliacao[crit.nome as keyof typeof avaliacao]}
                  </span>
                </div>
                <Input
                  id={crit.nome}
                  type="range"
                  min="0"
                  max="10"
                  step="0.5"
                  value={avaliacao[crit.nome as keyof typeof avaliacao] as number}
                  onChange={(e) =>
                    setAvaliacao({
                      ...avaliacao,
                      [crit.nome]: Number.parseFloat(e.target.value),
                    })
                  }
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>0</span>
                  <span>5</span>
                  <span>10</span>
                </div>
              </div>
            ))}

            <div className="space-y-2 pt-4">
              <Label htmlFor="parecer">Parecer Descritivo</Label>
              <Textarea
                id="parecer"
                placeholder="Escreva seu parecer sobre o trabalho..."
                rows={6}
                value={avaliacao.parecer}
                onChange={(e) => setAvaliacao({ ...avaliacao, parecer: e.target.value })}
                required
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="submit" className="flex-1">
                <Send className="h-4 w-4 mr-2" />
                Enviar Avaliação
              </Button>
              <Link href="/avaliacoes" className="flex-1">
                <Button type="button" variant="outline" className="w-full bg-transparent">
                  Cancelar
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  )
}
