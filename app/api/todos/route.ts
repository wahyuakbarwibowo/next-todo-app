import { NextResponse } from 'next/server';
import { Todo } from '../../types/todo';

let todos: Todo[] = [
  { id: 1, text: 'Belajar Next.js + TS' }
]

export async function GET() {
  return NextResponse.json(todos)
}

export async function POST(req: Request) {
  const body: { text: string } = await req.json()

  const newTodo: Todo = {
    id: Date.now(),
    text: body.text
  }

  todos.push(newTodo)
  return NextResponse.json(newTodo)
}

export async function DELETE(req: Request) {
  const body: { id: number } = await req.json()
  todos = todos.filter(todo => todo.id !== body.id)

  return NextResponse.json({ success: true })
}