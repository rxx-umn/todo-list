// Request handler - add your HTTP request handling logic here
export default class RequestHandler {
  private url: string
  private baseUrl: string
  private headers: HeadersInit

  constructor(url: string) {
    this.url = url
    this.baseUrl = import.meta.env.VITE_APP_API_URL || "https://service-profile.vercel.app"
    this.headers = {
      "Content-Type": "application/json",
      Accept: "application/json",
    }
  }

  private async handleRequest(url: string, options: RequestInit) {
    try {
      console.log("[v0] Making request to:", url, "with method:", options.method)

      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 10000) // 10 second timeout

      const response = await fetch(url, {
        ...options,
        mode: "cors",
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        console.error("[v0] Response not OK:", response.status, response.statusText)

        if (response.status === 504) {
          throw new Error("Server timeout - the API server is not responding")
        }
        if (response.status === 403 || response.status === 0) {
          throw new Error("CORS error - the API server is blocking this request")
        }

        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error("[v0] API Request Failed:", error)

      if (error instanceof Error) {
        if (error.name === "AbortError") {
          throw new Error("Request timeout - the server took too long to respond")
        }
        if (error.message.includes("Failed to fetch")) {
          throw new Error("Network error - check your internet connection or the API server may be down")
        }
      }

      throw error
    }
  }

  private buildUrl(endpoint?: string, params?: Record<string, unknown>) {
    const url = new URL(`${this.baseUrl}/${this.url}${endpoint ? `/${endpoint}` : ""}`)

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value))
        }
      })
    }

    return url.toString()
  }

  async get(params?: Record<string, unknown>) {
    return this.handleRequest(this.buildUrl(undefined, params), {
      method: "GET",
      headers: this.headers,
    })
  }

  async find(param: string) {
    return this.handleRequest(this.buildUrl(param), {
      method: "GET",
      headers: this.headers,
    })
  }

  async store(body: Record<string, unknown>) {
    return this.handleRequest(this.buildUrl(), {
      method: "POST",
      headers: this.headers,
      body: JSON.stringify(body),
    })
  }

  async update(id: string, body: Record<string, unknown>) {
    console.log("[v0] Updating todo with ID:", id, "Body:", body)
    return this.handleRequest(this.buildUrl(id), {
      method: "PUT",
      headers: this.headers,
      body: JSON.stringify(body),
    })
  }

  async delete(id: string) {
    return this.handleRequest(this.buildUrl(id), {
      method: "DELETE",
      headers: this.headers,
    })
  }
}
