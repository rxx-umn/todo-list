"use client"

// Todo detail screen - add your todo detail page here
import { useEffect, useState } from "react"
import { useParams, Link, useNavigate } from "react-router-dom"
import { TodoApi } from "@/services/resources"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { toast } from "sonner"

export function TodoDetailScreen() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [todo, setTodo] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const formatDate = (dateString: string | null | undefined) => {
    if (!dateString) return "No date"
    const date = new Date(dateString)
    return isNaN(date.getTime()) ? "Invalid date" : date.toLocaleString()
  }

  useEffect(() => {
    const fetchTodo = async () => {
      try {
        const data = await TodoApi.find(id!)
        setTodo(data)
      } catch (err) {
        setError("Failed to fetch todo")
        toast.error("Failed to fetch todo")
      } finally {
        setLoading(false)
      }
    }

    fetchTodo()
  }, [id])

  const handleToggleComplete = async (isCompleted: boolean) => {
    try {
      console.log("[v0] Updating todo:", id, { isCompleted })
      const updatedTodo = await TodoApi.update(id!, { isCompleted })
      setTodo(updatedTodo)
      toast.success("Todo updated successfully")
    } catch (err) {
      console.error("[v0] Update error:", err)
      toast.error("Failed to update todo. Server may be unavailable.")
    }
  }

  const handleDelete = async () => {
    try {
      await TodoApi.delete(id!)
      toast.success("Todo deleted successfully")
      navigate("/todos")
    } catch (err) {
      console.error("[v0] Delete error:", err)
      toast.error("Failed to delete todo. Server may be unavailable.")
    }
  }

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>
  if (!todo) return <div>Todo not found</div>

  return (
    <div className="container mx-auto py-8">
      <Card>
        <CardHeader className="flex flex-row items-center space-x-2">
          <Checkbox
            checked={todo.isCompleted}
            onCheckedChange={(checked) => handleToggleComplete(checked as boolean)}
          />
          <CardTitle className={todo.isCompleted ? "line-through text-gray-500" : ""}>{todo.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className={todo.isCompleted ? "line-through text-gray-500" : ""}>{todo.description}</p>
          <div className="mt-4 text-sm text-gray-500 space-y-1">
            <p>Created: {formatDate(todo.createdAt)}</p>
            {todo.editedAt && <p className="text-orange-600">Edited: {formatDate(todo.editedAt)}</p>}
            <p>Updated: {formatDate(todo.updatedAt)}</p>
          </div>
        </CardContent>
        <div className="p-6 flex justify-between">
          <Button variant="outline" asChild>
            <Link to="/todos">Back to List</Link>
          </Button>
          <div className="space-x-2">
            <Button asChild>
              <Link to={`/todos/${id}/edit`}>Edit</Link>
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
