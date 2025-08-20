// Todo store - add your todo state management here
import { create } from "zustand"
import { TodoApi, type Todo } from "@/services/resources"
import { toast } from "sonner"

interface TodoStore {
  todos: Todo[] | null
  loading: boolean
  error: string | null
  fetchTodos: () => Promise<void>
  addTodo: (todo: Omit<Todo, "id" | "createdAt" | "updatedAt" | "isCompleted">) => Promise<void>
  updateTodo: (id: string, updates: Partial<Todo>) => Promise<void>
  deleteTodo: (id: string) => Promise<void>
}

const useTodoStore = create<TodoStore>((set) => ({
  todos: null,
  loading: false,
  error: null,

  fetchTodos: async () => {
    set({ loading: true, error: null })
    try {
      const data = await TodoApi.get()
      console.log("[v0] API response:", data)

      let todos: Todo[]
      if (Array.isArray(data)) {
        todos = data
      } else if (data && typeof data === "object" && Array.isArray(data.Data)) {
        todos = data.Data
      } else if (data && typeof data === "object" && Array.isArray(data.data)) {
        todos = data.data
      } else if (data && typeof data === "object" && Array.isArray(data.todos)) {
        todos = data.todos
      } else {
        throw new Error("Received invalid data format from server")
      }

      set({ todos, loading: false })
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to fetch todos"
      console.error("Fetch todos error:", error)
      set({
        todos: null,
        error: message,
        loading: false,
      })
      toast.error(message)
    }
  },

  addTodo: async (todo) => {
    set({ loading: true, error: null })
    try {
      const newTodo = await TodoApi.store(todo)
      set((state) => ({
        todos: [...(state.todos || []), newTodo],
        loading: false,
      }))
      toast.success("Todo added successfully")
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to add todo"
      set({ error: message, loading: false })
      toast.error(message)
    }
  },

  updateTodo: async (id, updates) => {
    set({ loading: true, error: null })
    try {
      const updatedTodo = await TodoApi.update(id, updates)
      set((state) => ({
        todos: (state.todos || []).map((todo) => (todo.id === id ? { ...todo, ...updatedTodo } : todo)),
        loading: false,
      }))
      return updatedTodo
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to update todo"
      set({ error: message, loading: false })
      throw error
    }
  },

  deleteTodo: async (id) => {
    set({ loading: true, error: null })
    try {
      await TodoApi.delete(id)
      set((state) => ({
        todos: (state.todos || []).filter((todo) => todo.id !== id),
        loading: false,
      }))
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to delete todo"
      set({ error: message, loading: false })
      throw error
    }
  },
}))

export { useTodoStore }
