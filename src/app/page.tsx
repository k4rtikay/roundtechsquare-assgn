"use client";

import { useTodos } from "@/hooks/useTodos";

export default function Home() {
  const { data, isLoading, error } = useTodos({ page: 1, limit: 10 });
  return (
    <main>
      <h1>Hello World</h1>
      {isLoading && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}
      {data && (
        <ul>
          {data.map((todo: any) => (
            <li key={todo.id}>{todo.title}</li>
          ))}
        </ul>
      )}
    </main>
  );
}
