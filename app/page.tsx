"use client"

import { useEffect, useState } from "react"
import { Todo } from "./types/todo"

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [text, setText] = useState("")
  const [loading, setLoading] = useState(false)

  // fetch todos
  useEffect(() => {
    fetch("/api/todos")
      .then(res => res.json())
      .then((data: Todo[]) => setTodos(data))
  }, [])

  async function addTodo() {
    if (!text) return
    setLoading(true)

    const res = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    })

    const newTodo: Todo = await res.json()
    setTodos(prev => [...prev, newTodo])
    setText("")
    setLoading(false)
  }

  async function deleteTodo(id: number) {
    await fetch("/api/todos", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    })

    setTodos(prev => prev.filter(todo => todo.id !== id))
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-full max-w-md bg-white p-6 rounded-xl shadow">
        <h1 className="text-2xl font-bold mb-4">📝 Todo App</h1>

        <div className="flex gap-2 mb-4">
          <input
            className="flex-1 border rounded px-3 py-2"
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Tambah todo"
          />
          <button
            onClick={addTodo}
            disabled={loading}
            className="bg-blue-500 text-white px-4 rounded hover:bg-blue-600 disabled:opacity-50"
          >
            +
          </button>
        </div>

        <ul className="space-y-2">
          {todos.map(todo => (
            <li
              key={todo.id}
              className="flex justify-between items-center bg-gray-50 p-2 rounded"
            >
              <span>{todo.text}</span>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-red-500 hover:text-red-700"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
