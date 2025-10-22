import { NextResponse } from 'next/server';

let todos = [
  { id: '1', text: 'Learn Next.js', completed: false },
  { id: '2', text: 'Build a To-Do App', completed: true },
];

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const todo = todos.find((t) => t.id === params.id);
  if (todo) {
    return NextResponse.json(todo);
  }
  return new NextResponse('Todo not found', { status: 404 });
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const { text, completed } = await request.json();
  console.log(text, completed);
  
  const index = todos.findIndex((t) => t.id === params.id);
  console.log(index);
  if (index !== -1) {
    todos[index] = { ...todos[index], text, completed };
    return NextResponse.json(todos[index]);
  }
  return new NextResponse('Todo not found', { status: 404 });
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  todos = todos.filter((t) => t.id !== params.id);
    return  NextResponse.json(todos, { status: 204 });
}