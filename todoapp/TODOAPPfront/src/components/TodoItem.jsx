export default function TodoItem({
  todo,
  deleteTodo,
  toggleTodo,
}) {
  return (
    <div className="flex justify-between items-center border p-3 rounded-lg mb-3">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo)}
        />

        <span
          className={
            todo.completed
              ? "line-through text-gray-400"
              : ""
          }
        >
          {todo.title}
        </span>
      </div>

      <button
        onClick={() => deleteTodo(todo._id)}
        className="bg-red-500 text-white px-3 py-1 rounded"
      >
        Delete
      </button>
    </div>
  );
}