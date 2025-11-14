import { useState, useEffect } from "react"

/**
 * Hook básico de autenticação para Next.js App Router
 * Funciona mesmo sem API — útil para desenvolvimento inicial
 */

export function useAuth() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  // Carrega usuário salvo ao iniciar o app
  useEffect(() => {
    const saved = localStorage.getItem("user")

    if (saved) {
      try {
        setUser(JSON.parse(saved))
      } catch {
        setUser(null)
      }
    }

    setLoading(false)
  }, [])

  // Função fake de login (substituir por chamada API real)
  const login = async (email: string, password: string) => {
    const loggedUser = {
      id: 1,
      name: "Usuário Teste",
      email,
    }

    localStorage.setItem("user", JSON.stringify(loggedUser))
    setUser(loggedUser)

    return loggedUser
  }

  // Logout
  const logout = () => {
    localStorage.removeItem("user")
    setUser(null)
  }

  return {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user,
  }
}
