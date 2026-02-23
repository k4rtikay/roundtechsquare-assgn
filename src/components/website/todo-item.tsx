import { Todo } from "@/lib/api";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

interface TodoItemProps {
    todo: Todo;
    onToggle: (id: number) => void;
}

export function TodoItem({ todo, onToggle }: TodoItemProps) {
    return (
        <li
            className={cn(
                "bg-secondary/40 px-2 py-1 border border-border/50 rounded-md flex items-center gap-2 tracking-wide leading-relaxed",
                todo.completed && "text-muted-foreground"
            )}
        >
            <Checkbox
                onCheckedChange={() => onToggle(todo.id)}
                checked={todo.completed}
            />
            <span>{todo.title}</span>
        </li>
    );
}
