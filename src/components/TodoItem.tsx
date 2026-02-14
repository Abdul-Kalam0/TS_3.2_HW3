import { Todo } from "../types/todo";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
}

const TodoItem = ({ todo, onToggle }: TodoItemProps) => {
  return (
    <li>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />

      {todo.text}

      {todo.completed && <span> - Done</span>}
    </li>
  );
};

export default TodoItem;
