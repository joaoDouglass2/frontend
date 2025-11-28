const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

// OBJETO PRINCIPAL QUE O FRONT ESPERA
export const apiClient = {
  // rota de teste
  getTest: async () => {
    const res = await fetch(`${API_BASE}/api/test`);
    return res.json();
  },

  // eventos
  getEventos: async () => {
    const res = await fetch(`${API_BASE}/api/eventos`);
    return res.json();
  },

  getEvento: async (id: number) => {
    const res = await fetch(`${API_BASE}/api/eventos/${id}`);
    return res.json();
  },

  // submissões
  getSubmissoes: async () => {
    const res = await fetch(`${API_BASE}/api/submissoes`);
    return res.json();
  },

  criarSubmissao: async (data: any) => {
    const res = await fetch(`${API_BASE}/api/submissoes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  // usuários
  getUsuarios: async () => {
    const res = await fetch(`${API_BASE}/api/usuarios`);
    return res.json();
  },

  // dashboard
  getDashboard: async () => {
    const res = await fetch(`${API_BASE}/api/dashboard`);
    return res.json();
  },

  // avaliadores
  getAvaliadores: async () => {
    const res = await fetch(`${API_BASE}/api/avaliadores`);
    return res.json();
  },

  // notas
  getNotas: async (id: number) => {
    const res = await fetch(`${API_BASE}/api/notas/${id}`);
    return res.json();
  },

  enviarNota: async (id: number, data: any) => {
    const res = await fetch(`${API_BASE}/api/notas/${id}`, {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(data)
    });
    return res.json();
  },

  // categorias
  getCategorias: async () => {
    const res = await fetch(`${API_BASE}/api/categorias`);
    return res.json();
  },

  // admin
  aprovar: async (id: number) => {
    const res = await fetch(`${API_BASE}/api/admin/aprovar/${id}`, {
      method: "POST"
    });
    return res.json();
  },

  rejeitar: async (id: number) => {
    const res = await fetch(`${API_BASE}/api/admin/rejeitar/${id}`, {
      method: "POST"
    });
    return res.json();
  }
};
