"use client"

// Todo edit screen - add your todo edit page here
import { useParams, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { TodoApi } from "@/services/resources"
import { TodoForm } from "@/components/todo-form"
import { toast } from "sonner"

export function TodoEditScreen() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [initialValues, setInitialValues] = useState({
    title: "",
    description: "",
    dueDate: "",
    createdAt: "",
    editedAt: "",
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTodo = async () => {
      try {
        const todo = await TodoApi.find(id!)
        setInitialValues({
          title: todo.title,
          description: todo.description,
          dueDate: todo.dueDate || "",
          createdAt: todo.createdAt || "",
          editedAt: todo.editedAt || "",
        })
      } catch (err) {
        toast.error("Failed to fetch todo")
      } finally {
        setLoading(false)
      }
    }

    fetchTodo()
  }, [id])

  const handleSubmit = async (values: {
    title: string
    description: string
    dueDate?: string
    editedAt?: string
  }) => {
    try {
      await TodoApi.update(id!, values)
      toast.success("Todo updated successfully")
      navigate(`/todos/${id}`)
    } catch (err) {
      toast.error("Failed to update todo")
    }
  }

  if (loading) return <div>Loading...</div>

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6">Edit Todo</h1>
      <TodoForm initialValues={initialValues} onSubmit={handleSubmit} />
    </div>
  )
}
