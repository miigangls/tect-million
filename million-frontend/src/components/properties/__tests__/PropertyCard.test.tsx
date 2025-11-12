import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PropertyCard } from '../PropertyCard';
import type { Property } from '@/lib/types';

const mockProperty: Property = {
  _id: '1',
  idOwner: 'owner1',
  name: 'Casa Moderna',
  address: 'Calle Principal 123',
  price: 250000,
  imageUrl: 'https://example.com/image.jpg',
};

describe('PropertyCard', () => {
  it('debe renderizar la información de la propiedad', () => {
    render(<PropertyCard property={mockProperty} />);

    expect(screen.getByText('Casa Moderna')).toBeInTheDocument();
    expect(screen.getByText('Calle Principal 123')).toBeInTheDocument();
    expect(screen.getByText(/250.000/)).toBeInTheDocument();
  });

  it('debe tener un enlace al detalle de la propiedad', () => {
    render(<PropertyCard property={mockProperty} />);

    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/properties/1');
  });

  it('debe mostrar la imagen con el alt text correcto', () => {
    render(<PropertyCard property={mockProperty} />);

    const image = screen.getByAltText('Casa Moderna');
    expect(image).toBeInTheDocument();
  });
});

