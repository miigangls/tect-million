'use client';

import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { PropertiesQuery } from '@/lib/types';

interface PaginationProps {
  currentPage: number;
  total: number;
  limit: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  onSortChange: (sort: string) => void;
  currentSort: string;
}

export function Pagination({
  currentPage,
  total,
  limit,
  onPageChange,
  onLimitChange,
  onSortChange,
  currentSort,
}: PaginationProps) {
  const totalPages = Math.ceil(total / limit);
  const hasPrevious = currentPage > 1;
  const hasNext = currentPage < totalPages;

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-2">
        <Label htmlFor="sort">Ordenar por:</Label>
        <Select value={currentSort} onValueChange={onSortChange}>
          <SelectTrigger id="sort" className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="-createdAt">Más recientes</SelectItem>
            <SelectItem value="createdAt">Más antiguos</SelectItem>
            <SelectItem value="-price">Mayor precio</SelectItem>
            <SelectItem value="price">Menor precio</SelectItem>
            <SelectItem value="name">Nombre A-Z</SelectItem>
            <SelectItem value="-name">Nombre Z-A</SelectItem>
          </SelectContent>
        </Select>

        <Label htmlFor="limit">Por página:</Label>
        <Select
          value={limit.toString()}
          onValueChange={(value) => onLimitChange(Number(value))}
        >
          <SelectTrigger id="limit" className="w-[100px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="10">10</SelectItem>
            <SelectItem value="20">20</SelectItem>
            <SelectItem value="50">50</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={!hasPrevious}
          aria-label="Página anterior"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        <span className="text-sm text-muted-foreground">
          Página {currentPage} de {totalPages} ({total} resultados)
        </span>

        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={!hasNext}
          aria-label="Página siguiente"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

