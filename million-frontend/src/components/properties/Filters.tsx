'use client';

import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { PropertiesQuery } from '@/lib/types';

interface FiltersProps {
  filters: PropertiesQuery;
  onFiltersChange: (filters: PropertiesQuery) => void;
}

export function Filters({ filters, onFiltersChange }: FiltersProps) {
  const [localFilters, setLocalFilters] = useState<PropertiesQuery>(filters);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handleChange = (key: keyof PropertiesQuery, value: string | number | undefined) => {
    const newFilters = { ...localFilters, [key]: value || undefined };
    setLocalFilters(newFilters);
  };

  const handleApply = () => {
    onFiltersChange(localFilters);
  };

  const handleReset = () => {
    const resetFilters: PropertiesQuery = {
      page: 1,
      limit: 10,
      sort: '-createdAt',
    };
    setLocalFilters(resetFilters);
    onFiltersChange(resetFilters);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Filtros de Búsqueda</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Nombre</Label>
            <Input
              id="name"
              aria-label="Filtrar por nombre"
              placeholder="Ej: Casa moderna"
              value={localFilters.name || ''}
              onChange={(e) => handleChange('name', e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Dirección</Label>
            <Input
              id="address"
              aria-label="Filtrar por dirección"
              placeholder="Ej: Centro"
              value={localFilters.address || ''}
              onChange={(e) => handleChange('address', e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="priceMin">Precio Mínimo</Label>
            <Input
              id="priceMin"
              type="number"
              aria-label="Precio mínimo"
              placeholder="Ej: 100000"
              min="0"
              value={localFilters.priceMin || ''}
              onChange={(e) =>
                handleChange('priceMin', e.target.value ? Number(e.target.value) : undefined)
              }
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="priceMax">Precio Máximo</Label>
            <Input
              id="priceMax"
              type="number"
              aria-label="Precio máximo"
              placeholder="Ej: 500000"
              min="0"
              value={localFilters.priceMax || ''}
              onChange={(e) =>
                handleChange('priceMax', e.target.value ? Number(e.target.value) : undefined)
              }
            />
          </div>
        </div>

        <div className="flex gap-2">
          <Button onClick={handleApply}>Aplicar Filtros</Button>
          <Button variant="outline" onClick={handleReset}>
            Limpiar
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

