"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

interface TodoFormProps {
    onAdd: (title: string) => void;
}

export function TodoForm({ onAdd }: TodoFormProps) {
    const [inputValue, setInputValue] = useState("");

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();
        if (!inputValue.trim()) return;
        onAdd(inputValue.trim());
        setInputValue("");
    };

    return (
        <form onSubmit={handleSubmit} className="inline-flex gap-4">
            <Input
                type="text"
                placeholder="Add a new task"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="rounded-lg"
            />
            <Button type="submit" className="rounded-lg">
                <PlusCircle className="size-4" /> Add
            </Button>
        </form>
    );
}
