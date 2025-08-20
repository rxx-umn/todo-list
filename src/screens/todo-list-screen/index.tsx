// Todo list screen - add your todo list page here
import { useEffect, useState } from "react";
import { useTodoStore } from "@/stores/useTodoStore";
import { TodoList } from "@/components/todo-list";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export function TodoListScreen() {
  const { todos, loading, error, fetchTodos, updateTodo, deleteTodo } = useTodoStore();
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  // Safe handling of todos data
  const safeTodos = Array.isArray(todos) ? todos : [];
  const filteredTodos = safeTodos.filter(todo => 
    todo?.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    todo?.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading && safeTodos.length === 0) {
    return <div className="p-4">Loading todos...</div>;
  }

  if (error) {
    return (
      <div className="p-4 text-red-500">
        Error: {error}
        <Button 
          onClick={fetchTodos} 
          className="mt-2"
          variant="outline"
        >
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h1 className="text-2xl font-bold">Todo List</h1>
        <Button asChild>
          <Link to="/todos/new" className="whitespace-nowrap">
            Add Todo
          </Link>
        </Button>
      </div>
      
      <div className="mb-6 max-w-md">
        <Input
          placeholder="Search todos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      
      {filteredTodos.length > 0 ? (
        <TodoList
          todos={filteredTodos}
          onToggleComplete={async (id, isCompleted) => {
            try {
              await updateTodo(id, { isCompleted });
              toast.success("Todo updated");
            } catch {
              toast.error("Failed to update todo");
            }
          }}
          onDelete={async (id) => {
            try {
              await deleteTodo(id);
              toast.success("Todo deleted");
            } catch {
              toast.error("Failed to delete todo");
            }
          }}
        />
      ) : (
        <div className="p-4 border rounded-lg text-center">
          {safeTodos.length === 0 ? "No todos found" : "No matching todos found"}
        </div>
      )}
    </div>
  );
}
