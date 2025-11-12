'use client';

import { useState } from 'react';
import { useProperties } from '@/lib/hooks/useProperties';
import { Filters } from '@/components/properties/Filters';
import { PropertyCard } from '@/components/properties/PropertyCard';
import { Pagination } from '@/components/properties/Pagination';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent } from '@/components/ui/card';
import type { PropertiesQuery } from '@/lib/types';
import { AlertCircle } from 'lucide-react';

export default function PropertiesPage() {
  const [filters, setFilters] = useState<PropertiesQuery>({
    page: 1,
    limit: 10,
    sort: '-createdAt',
  });

  const { data, isLoading, isError, error } = useProperties(filters);

  const handleFiltersChange = (newFilters: PropertiesQuery) => {
    setFilters({ ...newFilters, page: 1 });
  };

  const handlePageChange = (page: number) => {
    setFilters({ ...filters, page });
  };

  const handleLimitChange = (limit: number) => {
    setFilters({ ...filters, limit, page: 1 });
  };

  const handleSortChange = (sort: string) => {
    setFilters({ ...filters, sort, page: 1 });
  };

  return (
    <div className="container mx-auto space-y-6 p-4 md:p-6 lg:p-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Propiedades</h1>
        <p className="text-muted-foreground">
          Explora nuestra selección de propiedades disponibles
        </p>
      </div>

      <Filters filters={filters} onFiltersChange={handleFiltersChange} />

      {isLoading && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Card key={i}>
              <Skeleton className="h-48 w-full" />
              <CardContent className="space-y-2 p-6">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-1/2" />
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {isError && (
        <Card className="border-destructive">
          <CardContent className="flex items-center gap-2 p-6 text-destructive">
            <AlertCircle className="h-5 w-5" />
            <div>
              <p className="font-semibold">Error al cargar propiedades</p>
              <p className="text-sm">
                {error instanceof Error ? error.message : 'Error desconocido'}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {!isLoading && !isError && data && (
        <>
          {data.data.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center text-muted-foreground">
                <p className="text-lg">No se encontraron propiedades</p>
                <p className="text-sm">Intenta ajustar los filtros de búsqueda</p>
              </CardContent>
            </Card>
          ) : (
            <>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {data.data.map((property) => (
                  <PropertyCard key={property._id} property={property} />
                ))}
              </div>

              <Pagination
                currentPage={data.page}
                total={data.total}
                limit={data.limit}
                onPageChange={handlePageChange}
                onLimitChange={handleLimitChange}
                onSortChange={handleSortChange}
                currentSort={filters.sort || '-createdAt'}
              />
            </>
          )}
        </>
      )}
    </div>
  );
}

