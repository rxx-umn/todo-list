"use client"

// Todo create screen - add your todo creation page here
import { useNavigate } from "react-router-dom"
import { useTodoStore } from "@/stores/useTodoStore"
import { TodoForm } from "@/components/todo-form"
import { toast } from "sonner"

export function TodoCreateScreen() {
  const navigate = useNavigate()
  const { addTodo } = useTodoStore()

  const handleSubmit = async (values: {
    title: string
    description: string
    dueDate?: string
    editedAt?: string
  }) => {
    try {
      const todoData = {
        ...values,
        createdAt: new Date().toISOString(),
      }
      await addTodo(todoData)
      toast.success("Todo created successfully")
      navigate("/todos")
    } catch (err) {
      toast.error("Failed to create todo")
    }
  }

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6">Create New Todo</h1>
      <TodoForm onSubmit={handleSubmit} />
    </div>
  )
}
