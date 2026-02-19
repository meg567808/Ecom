export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000"

export type ApiError = {
  status: boolean
  message: string
}

async function request<T>(
  path: string,
  options: RequestInit = {},
  useAuth: boolean = false
): Promise<T> {
  const url = `${API_BASE_URL}${path}`

  const headers: HeadersInit = {
    ...(options.body instanceof FormData
      ? {}
      : { "Content-Type": "application/json" }),
    ...(options.headers || {})
  }

  if (useAuth) {
    const token = localStorage.getItem("token")
    if (token) {
      ;(headers as Record<string, string>)["Authorization"] = `Bearer ${token}`
    }
  }

  const response = await fetch(url, {
    ...options,
    headers
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    const message =
      (data && (data.message || data.error || data.msg)) ||
      `Request failed with status ${response.status}`

    const error = new Error(message) as Error & {
      status?: number
      raw?: unknown
    }
    error.status = response.status
    error.raw = data
    throw error
  }

  return data as T
}

export const api = {
  post: <T>(path: string, body?: unknown, useAuth: boolean = false) =>
    request<T>(
      path,
      {
        method: "POST",
        body: body instanceof FormData ? body : JSON.stringify(body)
      },
      useAuth
    ),
  get: <T>(path: string, useAuth: boolean = false) =>
    request<T>(
      path,
      {
        method: "GET"
      },
      useAuth
    ),
  put: <T>(path: string, body?: unknown, useAuth: boolean = false) =>
    request<T>(
      path,
      {
        method: "PUT",
        body: body instanceof FormData ? body : JSON.stringify(body)
      },
      useAuth
    ),
  delete: <T>(path: string, useAuth: boolean = false) =>
    request<T>(
      path,
      {
        method: "DELETE"
      },
      useAuth
    )
}


