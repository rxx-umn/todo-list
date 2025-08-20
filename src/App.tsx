import { Routes, Route, Link, Navigate } from "react-router-dom";
import { TodoListScreen } from "@/screens/todo-list-screen";
import { TodoDetailScreen } from "@/screens/todo-detail-screen";
import { TodoCreateScreen } from "@/screens/todo-create-screen";
import { TodoEditScreen } from "@/screens/todo-edit-screen";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Link to="/todos" className="text-lg font-semibold">
            Todo App
          </Link>
          <div className="space-x-4">
            <Link 
              to="/todos/new" 
              className="text-blue-600 hover:text-blue-800"
            >
              Create New
            </Link>
          </div>
        </div>
      </nav>
      
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Navigate to="/todos" replace />} />
          <Route path="/todos" element={<TodoListScreen />} />
          <Route path="/todos/new" element={<TodoCreateScreen />} />
          <Route path="/todos/:id" element={<TodoDetailScreen />} />
          <Route path="/todos/:id/edit" element={<TodoEditScreen />} />
          <Route path="*" element={<Navigate to="/todos" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;