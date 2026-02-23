interface getTodoProps {
    page?: number;
    limit?: number;
}

export async function getTodos({ page = 1, limit = 10 }: getTodoProps) {
    const res = await fetch(`https://jsonplaceholder.typicode.com/todos?_page=${page}&_limit=${limit}`);
    if (!res.ok) {
        throw new Error("Failed to fetch todos!");
    }
    return res.json();
}