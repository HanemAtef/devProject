import TodoItem from "./TodoItem";

export default function TodoList({
  todos,
  deleteTodo,
  toggleTodo,
}) {
  return (
    <div>
      {todos.map((todo) => (
        <TodoItem
          key={todo._id}
          todo={todo}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
        />
      ))}
    </div>
  );
}