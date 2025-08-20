"use client"

// Todo list component - add your todo list here
import type { Todo } from "@/services/resources"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Link } from "react-router-dom"

interface TodoListProps {
  todos: Todo[]
  onToggleComplete: (id: string, isCompleted: boolean) => void
  onDelete: (id: string) => void
}

export function TodoList({ todos, onToggleComplete, onDelete }: TodoListProps) {
  const formatDate = (dateString: string | null | undefined) => {
    if (!dateString) return "No date"
    const date = new Date(dateString)
    return isNaN(date.getTime()) ? "Invalid date" : date.toLocaleString()
  }

  return (
    <div className="grid gap-4">
      {todos.map((todo) => (
        <Card key={todo.id} className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center space-x-2">
            <Checkbox
              checked={todo.isCompleted}
              onCheckedChange={(checked) => onToggleComplete(todo.id, checked as boolean)}
            />
            <CardTitle className={todo.isCompleted ? "line-through text-gray-500" : ""}>{todo.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className={todo.isCompleted ? "line-through text-gray-500" : ""}>{todo.description}</p>
          </CardContent>
          <CardFooter className="flex justify-between">
            <div className="text-sm text-gray-500">
              {todo.editedAt ? (
                <span className="text-orange-600">Edited: {formatDate(todo.editedAt)}</span>
              ) : (
                <span>Created: {formatDate(todo.createdAt)}</span>
              )}
            </div>
            <div className="space-x-2">
              <Button variant="outline" size="sm" asChild>
                <Link to={`/todos/${todo.id}`}>View</Link>
              </Button>
              <Button variant="destructive" size="sm" onClick={() => onDelete(todo.id)}>
                Delete
              </Button>
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
