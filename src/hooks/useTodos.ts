"use client";

import { useQuery } from "@tanstack/react-query";
import { getTodos } from "@/lib/api";

export function useTodos({ page, limit }: { page?: number; limit?: number }) {
    return useQuery({
        queryKey: ["todos", page, limit],
        queryFn: () => getTodos({ page, limit }),
    });
}