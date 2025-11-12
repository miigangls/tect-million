'use client';

import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { useProperty } from '@/lib/hooks/useProperty';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function PropertyDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const { data: property, isLoading, isError, error } = useProperty(id);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (isLoading) {
    return (
      <div className="container mx-auto space-y-6 p-4 md:p-6 lg:p-8">
        <Skeleton className="h-10 w-32" />
        <Card>
          <Skeleton className="h-96 w-full" />
          <CardContent className="space-y-4 p-6">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-6 w-1/2" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isError || !property) {
    return (
      <div className="container mx-auto space-y-6 p-4 md:p-6 lg:p-8">
        <Button variant="ghost" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver
        </Button>
        <Card className="border-destructive">
          <CardContent className="flex items-center gap-2 p-6 text-destructive">
            <AlertCircle className="h-5 w-5" />
            <div>
              <p className="font-semibold">Error al cargar la propiedad</p>
              <p className="text-sm">
                {error instanceof Error ? error.message : 'Propiedad no encontrada'}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto space-y-6 p-4 md:p-6 lg:p-8">
      <Button variant="ghost" onClick={() => router.push('/properties')}>
        <ArrowLeft className="mr-2 h-4 w-4" />
        Volver a Propiedades
      </Button>

      <Card>
        <div className="relative h-96 w-full overflow-hidden md:h-[500px]">
          <Image
            src={property.imageUrl}
            alt={property.name}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </div>
        <CardHeader>
          <CardTitle className="text-3xl">{property.name}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground">Dirección</h3>
            <p className="text-lg">{property.address}</p>
          </div>

          <Separator />

          <div>
            <h3 className="text-sm font-semibold text-muted-foreground">Precio</h3>
            <p className="text-3xl font-bold text-primary">{formatPrice(property.price)}</p>
          </div>

          <Separator />

          <div>
            <h3 className="text-sm font-semibold text-muted-foreground">ID de Propietario</h3>
            <p className="text-sm font-mono">{property.idOwner}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

