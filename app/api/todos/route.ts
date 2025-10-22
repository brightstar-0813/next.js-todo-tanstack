import { NextResponse } from 'next/server';

let todos = [
  { id: '1', text: 'Learn Next.js', completed: false },
  { id: '2', text: 'Build a To-Do App', completed: true },
];

export async function GET() {
  return NextResponse.json(todos);
}

export async function POST(request: Request) {
  const { text } = await request.json();
  const newTodo = { id: String(todos.length + 1), text, completed: false };
  todos.push(newTodo);
  return NextResponse.json(newTodo, { status: 201 });
}