"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Upload } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function NovaSubmissao() {
  const [formData, setFormData] = useState({
    titulo: "",
    resumo: "",
    eventoId: "",
    arquivo: null as File | null,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Criando submissão:", formData)
    // Aqui vai a lógica para salvar no banco
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/submissoes">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold">Nova Submissão</h1>
          <p className="text-muted-foreground">Envie seu trabalho acadêmico</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Informações da Submissão</CardTitle>
            <CardDescription>Preencha os dados do seu trabalho</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="eventoId">Evento</Label>
              <Select
                value={formData.eventoId}
                onValueChange={(value) => setFormData({ ...formData, eventoId: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o evento" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Simpósio de Tecnologia 2024</SelectItem>
                  <SelectItem value="2">Congresso de Inovação</SelectItem>
                  <SelectItem value="3">Workshop de IA</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="titulo">Título do Trabalho</Label>
              <Input
                id="titulo"
                placeholder="Ex: Inteligência Artificial na Educação"
                value={formData.titulo}
                onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="resumo">Resumo</Label>
              <Textarea
                id="resumo"
                placeholder="Descreva seu trabalho..."
                rows={6}
                value={formData.resumo}
                onChange={(e) => setFormData({ ...formData, resumo: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="arquivo">Arquivo do Trabalho</Label>
              <div className="border-2 border-dashed rounded-lg p-8 text-center">
                <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <Input
                  id="arquivo"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => setFormData({ ...formData, arquivo: e.target.files?.[0] || null })}
                  className="max-w-xs mx-auto"
                  required
                />
                <p className="text-sm text-muted-foreground mt-2">PDF, DOC ou DOCX (máx. 10MB)</p>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="submit" className="flex-1">
                Enviar Submissão
              </Button>
              <Link href="/submissoes" className="flex-1">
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
