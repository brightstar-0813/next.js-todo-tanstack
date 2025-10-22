'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import React, { useState } from 'react';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

export default function HomePage() {
  const queryClient = useQueryClient();
  const [newTodoText, setNewTodoText] = useState('');

  const { data: todos, isLoading, error } = useQuery<Todo[]>({
    queryKey: ['todos'],
    queryFn: async () => {
      const res = await fetch('/api/todos');
      if (!res.ok) throw new Error('Failed to fetch todos');
      return res.json();
    },
  });

  const addTodoMutation = useMutation({
    mutationFn: async (text: string) => {
      const res = await fetch('/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      if (!res.ok) throw new Error('Failed to add todo');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
      setNewTodoText('');
    },
  });

  const toggleTodoMutation = useMutation({
    mutationFn: async (todo: Todo) => {
      const res = await fetch(`/api/todos/${todo.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...todo, completed: !todo.completed }),
      });
      if (!res.ok) throw new Error('Failed to update todo');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });

  const deleteTodoMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/todos/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete todo');
      return null;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });

  if (isLoading) return <div className='bg-amber-100 text-amber-700 min-h-dvh p-4 text-xl'>Loading todos...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className='max-w-[1440px] m-auto bg-amber-100'>
      <h1 className='bg-amber-700 text-2xl text-white p-4'>My ToDo List</h1>
      <div className='text-amber-700 p-4  mx-12' style={{ minHeight: " calc(100vh - 7rem)" }}>
        <div className='flex justify-between'>
          <input
            type="text"
            value={newTodoText}
            onChange={(e) => setNewTodoText(e.target.value)}
            placeholder="Add a new todo"
            className='px-2 border-b border-amber-700'
          />
          <button className='border rounded-sm p-2 hover:bg-blue-400' onClick={() => { if (newTodoText.length) addTodoMutation.mutate(newTodoText) }} disabled={addTodoMutation.isPending}>
            Add Todo
          </button>
        </div>
        <ul className='mt-8'>
          {todos?.map((todo) => (
            <li key={todo.id} className='flex justify-between'>
              <span>{todo.id}</span>
              <span
                style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}
                onClick={() => toggleTodoMutation.mutate(todo)}
              >
                {todo.text}
              </span>
              <button className='border rounded-sm p-2 hover:bg-red-400 hover:text-amber-100' onClick={() => deleteTodoMutation.mutate(todo.id)} disabled={deleteTodoMutation.isPending}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
      <h2 className='bg-amber-700 text-2xl text-white p-2 px-4'>Using Tanstack Query</h2>
    </div>
  );
}