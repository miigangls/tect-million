import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Filters } from '../Filters';
import type { PropertiesQuery } from '@/lib/types';

describe('Filters', () => {
  const mockOnFiltersChange = vi.fn();
  const defaultFilters: PropertiesQuery = {
    page: 1,
    limit: 10,
    sort: '-createdAt',
  };

  it('debe renderizar los campos de filtro', () => {
    render(<Filters filters={defaultFilters} onFiltersChange={mockOnFiltersChange} />);

    expect(screen.getByLabelText(/nombre/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/dirección/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/precio mínimo/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/precio máximo/i)).toBeInTheDocument();
  });

  it('debe llamar onFiltersChange al aplicar filtros', () => {
    render(<Filters filters={defaultFilters} onFiltersChange={mockOnFiltersChange} />);

    const nameInput = screen.getByLabelText(/nombre/i);
    fireEvent.change(nameInput, { target: { value: 'Casa' } });

    const applyButton = screen.getByText(/aplicar filtros/i);
    fireEvent.click(applyButton);

    expect(mockOnFiltersChange).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Casa',
      })
    );
  });

  it('debe limpiar los filtros al hacer clic en limpiar', () => {
    const filtersWithData: PropertiesQuery = {
      name: 'Casa',
      address: 'Centro',
      page: 1,
      limit: 10,
      sort: '-createdAt',
    };

    render(<Filters filters={filtersWithData} onFiltersChange={mockOnFiltersChange} />);

    const resetButton = screen.getByText(/limpiar/i);
    fireEvent.click(resetButton);

    expect(mockOnFiltersChange).toHaveBeenCalledWith(
      expect.objectContaining({
        page: 1,
        limit: 10,
        sort: '-createdAt',
      })
    );
  });
});

