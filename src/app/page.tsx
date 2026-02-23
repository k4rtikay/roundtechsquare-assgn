"use client";

import { useTodos } from "@/hooks/useTodos";
import { useState, useEffect } from "react";
import { Todo } from "@/lib/api";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { TodoItem } from "@/components/website/todo-item";
import { TodoForm } from "@/components/website/todo-form";
import { PaginationFooter } from "@/components/website/pagination-footer";


//I am using limit of 10 per page, and total pages as 20 as per the requirement.
const LIMIT = 10;
const TOTAL_PAGES = 20;

export default function Home() {
  const [page, setPage] = useState(1);
  const [localData, setLocalData] = useState<Todo[]>([]);

  const { data, isLoading, error } = useTodos({ page, limit: LIMIT });

  const handleToggle = (id: number) => {
    setLocalData((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleAddTodo = (title: string) => {
    setLocalData((prev) => [
      { id: Date.now(), title, userId: 1, completed: false },
      ...prev,
    ]);
  };

  useEffect(() => {
    if (data) {
      setLocalData(data);
    }
  }, [data]);

  return (
    <main className="flex flex-col gap-4 w-full justify-center items-center">
      <h1 className="mt-8 text-xl md:text-2xl font-semibold tracking-wide">Hi, RoundTechSquare! 🎉</h1>
      <p className="text-sm text-muted-foreground tracking-wide">Here&apos;s a simple todo list.</p>

      <Card className="w-[320px] md:w-[480px] lg:w-[640px]">
        <CardHeader>
          <TodoForm onAdd={handleAddTodo} />
        </CardHeader>
        <CardContent className="max-h-[360px] sm:max-h-[400px] overflow-y-auto [scrollbar-width:none]">
          {isLoading && (
            <div className="w-full h-[360px] sm:h-[400px] flex justify-center items-center">
              <Loader2 className="animate-spin" />
            </div>
          )}
          {error && (
            <div className="w-full h-[360px] sm:h-[400px] flex justify-center items-center text-red-500/80">
              Error: {error.message}
            </div>
          )}
          {localData && (
            <ul className="space-y-2">
              {localData.map((todo) => (
                <TodoItem key={todo.id} todo={todo} onToggle={handleToggle} />
              ))}
            </ul>
          )}
        </CardContent>
        <CardFooter className="w-full justify-between items-center border-t-2 pt-4">
          <PaginationFooter
            page={page}
            totalPages={TOTAL_PAGES}
            onPrevious={() => setPage((old) => Math.max(old - 1, 1))}
            onNext={() => {
              if (page < TOTAL_PAGES) {
                setPage((old) => old + 1);
              }
            }}
          />
        </CardFooter>
      </Card>
    </main>
  );
}
