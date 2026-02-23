"use client";

import { useTodos } from "@/hooks/useTodos";
import { useState, useEffect } from "react";
import { Todo } from "@/lib/api";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, PlusCircle, Loader2, Calendar } from "lucide-react";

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

  return (
    <main className="flex flex-col gap-4 w-full justify-center items-center">
      <h1 className="mt-4 text-xl md:text-2xl font-semibold tracking-wide">Hi, RoundTechSquare! 🎉</h1>
      <p className="text-sm text-muted-foreground tracking-wide">Here's a simple todo list.</p>

      <Card
        className="w-[320px] md:w-[480px] lg:w-[640px]"
      >
        <CardHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAddTodo(inputValue);
              setInputValue("");
            }}
            className="inline-flex gap-4"
          >
            <Input
              type="text"
              placeholder="add new todo..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="rounded-lg"
            />
            <Button type="submit" className="rounded-lg"> <PlusCircle className="size-4" /> Add</Button>
          </form>
        </CardHeader>
        <CardContent className="max-h-[360px] sm:max-h-[400px] overflow-y-auto [scrollbar-width:none]">
          {isLoading && <div className="w-full h-[360px] sm:h-[400px] flex justify-center items-center">
            <Loader2 className="animate-spin" />
          </div>}
          {error && <div className="w-full h-[360px] sm:h-[400px] flex justify-center items-center text-red-500/80">Error: {error.message}</div>}
          {localData && (
            <ul className="space-y-2">
              {localData.map((todo: Todo) => (
                <li className={cn("bg-secondary/40 px-2 py-1 border border-border/50 rounded-md flex items-center gap-2 tracking-wide leading-relaxed", todo.completed ? "text-muted-foreground" : "")} key={todo.id}>
                  <Checkbox onCheckedChange={() => handleCheckboxClick(todo.id)} checked={todo.completed} />
                  <span>{todo.title}</span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
        <CardFooter className="w-full justify-between items-center border-t-2 pt-4">
          <div className="inline-flex gap-2 items-center font-medium text-sm text-muted-foreground tracking-wide"> <Calendar className="size-4" /> {new Date().toLocaleDateString()}</div>
          <div className="flex items-center gap-2">
            <span className="text-sm tracking-wide border rounded-md px-2 py-1 shadow-sm">{`${page}/20`}</span>
            <Button
              variant={"outline"}
              size={"icon-xs"}
              onClick={() => setPage((old) => Math.max(old - 1, 0))}
              disabled={page === 0}
            >
              <ChevronLeft />
            </Button>
            <Button
              variant={"outline"}
              size={"icon-xs"}
              onClick={() => {
                if (!isPlaceholderData && data?.length !== 0) {
                  setPage((old) => old + 1)
                }
              }}
              disabled={isPlaceholderData || data?.length === 0}
            >
              <ChevronRight />
            </Button>
          </div>
        </CardFooter>
      </Card>
    </main>
  );
}

