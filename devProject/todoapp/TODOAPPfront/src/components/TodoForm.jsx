import { useState } from "react";

export default function TodoForm({ addTodo }) {
  const [title, setTitle] = useState("");

  const submit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    addTodo(title);

    setTitle("");
  };

  return (
    <form onSubmit={submit} className="flex gap-3 mb-5">
      <input
        type="text"
        placeholder="New Todo..."
        className="border p-3 rounded-lg flex-1"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button className="bg-blue-600 text-white px-5 rounded-lg">
        Add
      </button>
    </form>
  );
}