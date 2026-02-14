import { useState } from "react";
import Header from "./components/Header";
import TodoList from "./components/TodoList";
import { Todo } from "./types/todo";

const initialTodos: Todo[] = [
  { id: 1, text: "Learn TypeScript", completed: false },
  { id: 2, text: "Build a React app", completed: false },
  { id: 3, text: "Drink water", completed: true },
];

const App = () => {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);

  const handleToggle = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div>
      <Header title="My Todo App" />
      <TodoList todos={todos} onToggle={handleToggle} />
    </div>
  );
};

export default App;
