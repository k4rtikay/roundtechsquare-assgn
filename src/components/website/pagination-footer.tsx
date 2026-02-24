import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";

interface PaginationFooterProps {
    page: number;
    totalPages: number;
    onPrevious: () => void;
    onNext: () => void;
}

export function PaginationFooter({
    page,
    totalPages,
    onPrevious,
    onNext,
}: PaginationFooterProps) {
    
    const [currentDate, setCurrentDate] = useState("");

    useEffect(() => {
        setCurrentDate(new Date().toLocaleDateString());
    }, []);

    return (
        <>
            <div className="inline-flex gap-2 items-center font-medium text-sm text-muted-foreground tracking-wide">
                <Calendar className="size-4" /> {currentDate}
            </div>
            <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-muted-foreground border rounded-md px-2 py-1 shadow-xs">
                    <span className="text-foreground">{page}</span> of {totalPages}
                </span>
                <Button
                    variant={"outline"}
                    size={"icon-xs"}
                    onClick={onPrevious}
                    disabled={page === 1}
                >
                    <ChevronLeft />
                </Button>
                <Button
                    variant={"outline"}
                    size={"icon-xs"}
                    onClick={onNext}
                    disabled={page >= totalPages}
                >
                    <ChevronRight />
                </Button>
            </div>
        </>
    );
}
