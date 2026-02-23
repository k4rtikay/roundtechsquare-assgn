"use client";

import { useTodos } from "@/hooks/useTodos";
import { useState, useEffect } from "react";
import { Todo } from "@/lib/api";

export default function Home() {
  const [page, setPage] = useState(1);
  const [localData, setLocalData] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState("");

  const { data, isLoading, error, isPlaceholderData } = useTodos({ page, limit: 10 });

  const handleCheckboxClick = (id: number) => {
    setLocalData((prevData) =>
      prevData.map((todo: Todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleAddTodo = (title: string) => {
    setLocalData((prevData) => [...prevData, { id: Date.now(), title: title, userId: 1, completed: false }]);
  };

  useEffect(() => {
    if (data) {
      setLocalData(data);
    }
  }, [data]);

  console.log(isPlaceholderData, data?.length)

  return (
    <main>
      <h1>{`Todos - Page ${page}`}</h1>

      <form onSubmit={(e) => {
        e.preventDefault();
        handleAddTodo(inputValue);
        setInputValue("");
      }}>
        <input type="text" placeholder="add new todo..." value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
        <button type="submit">Add Todo</button>
      </form>


      {isLoading && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}
      {localData && (
        <ul>
          {localData.map((todo: Todo) => (
            <li className="flex items-center gap-2" key={todo.id}> <button onClick={() => handleCheckboxClick(todo.id)} className="border border-px rounded-md w-8 h-8 bg-white">
              {
                todo.completed ? "✓" : "✗"
              }
            </button> <span>{todo.title} + {todo.userId}</span> <hr /></li>
          ))}
        </ul>
      )}
      <button
        onClick={() => setPage((old) => Math.max(old - 1, 0))}
        disabled={page === 0}
      >
        Previous
      </button>

      <button
        onClick={() => {
          if (!isPlaceholderData && data?.length !== 0) {
            setPage((old) => old + 1)
          }
        }}

        disabled={isPlaceholderData || data?.length === 0}
      >
        Next
      </button>
    </main>
  );
}
