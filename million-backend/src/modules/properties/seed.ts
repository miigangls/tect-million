import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../app.module';
import { PropertiesService } from './properties.service';
import { CreatePropertyDto } from './dto/create-property.dto';

const propertiesSeed: CreatePropertyDto[] = [
  {
    idOwner: '507f1f77bcf86cd799439011',
    name: 'Casa moderna en el centro',
    address: 'Calle Principal 123, Ciudad',
    price: 250000,
    imageUrl: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994',
  },
  {
    idOwner: '507f1f77bcf86cd799439012',
    name: 'Apartamento con vista al mar',
    address: 'Avenida Costera 456, Playa',
    price: 180000,
    imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267',
  },
  {
    idOwner: '507f1f77bcf86cd799439013',
    name: 'Villa de lujo en las colinas',
    address: 'Camino de las Colinas 789, Montaña',
    price: 750000,
    imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811',
  },
  {
    idOwner: '507f1f77bcf86cd799439014',
    name: 'Casa tradicional renovada',
    address: 'Plaza Mayor 321, Centro Histórico',
    price: 320000,
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9',
  },
  {
    idOwner: '507f1f77bcf86cd799439015',
    name: 'Loft industrial en zona trendy',
    address: 'Calle Industrial 654, Distrito Moderno',
    price: 195000,
    imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688',
  },
  {
    idOwner: '507f1f77bcf86cd799439016',
    name: 'Casa familiar con jardín',
    address: 'Avenida Residencial 987, Suburbio',
    price: 280000,
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
  },
  {
    idOwner: '507f1f77bcf86cd799439017',
    name: 'Penthouse con terraza',
    address: 'Torre Residencial 147, Zona Alta',
    price: 450000,
    imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
  },
  {
    idOwner: '507f1f77bcf86cd799439018',
    name: 'Casa minimalista de diseño',
    address: 'Calle Minimalista 258, Barrio Moderno',
    price: 380000,
    imageUrl: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a869',
  },
  {
    idOwner: '507f1f77bcf86cd799439019',
    name: 'Apartamento acogedor en el centro',
    address: 'Calle Central 369, Centro',
    price: 150000,
    imageUrl: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d',
  },
  {
    idOwner: '507f1f77bcf86cd799439020',
    name: 'Mansión con piscina',
    address: 'Avenida Exclusiva 741, Zona Premium',
    price: 1200000,
    imageUrl: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b',
  },
  {
    idOwner: '507f1f77bcf86cd799439021',
    name: 'Casa rústica en el campo',
    address: 'Camino Rural 852, Campo',
    price: 175000,
    imageUrl: 'https://images.unsplash.com/photo-1600585154084-4e5fe7c39198',
  },
  {
    idOwner: '507f1f77bcf86cd799439022',
    name: 'Estudio moderno en zona universitaria',
    address: 'Calle Universitaria 963, Campus',
    price: 95000,
    imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
  },
  {
    idOwner: '507f1f77bcf86cd799439023',
    name: 'Casa de playa con acceso directo',
    address: 'Playa Privada 159, Costa',
    price: 550000,
    imageUrl: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d',
  },
  {
    idOwner: '507f1f77bcf86cd799439024',
    name: 'Duplex en zona comercial',
    address: 'Avenida Comercial 357, Distrito Comercial',
    price: 220000,
    imageUrl: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea',
  },
  {
    idOwner: '507f1f77bcf86cd799439025',
    name: 'Casa ecológica con paneles solares',
    address: 'Calle Verde 468, Eco Barrio',
    price: 310000,
    imageUrl: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b',
  },
  {
    idOwner: '507f1f77bcf86cd799439026',
    name: 'Apartamento tipo estudio',
    address: 'Calle Compacta 579, Centro',
    price: 85000,
    imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
  },
  {
    idOwner: '507f1f77bcf86cd799439027',
    name: 'Casa colonial restaurada',
    address: 'Plaza Colonial 680, Casco Antiguo',
    price: 420000,
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
  },
  {
    idOwner: '507f1f77bcf86cd799439028',
    name: 'Villa mediterránea',
    address: 'Avenida Mediterránea 791, Colina',
    price: 680000,
    imageUrl: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d',
  },
  {
    idOwner: '507f1f77bcf86cd799439029',
    name: 'Casa prefabricada moderna',
    address: 'Calle Innovadora 802, Nuevo Barrio',
    price: 165000,
    imageUrl: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a869',
  },
  {
    idOwner: '507f1f77bcf86cd799439030',
    name: 'Chalet alpino con chimenea',
    address: 'Montaña Alta 913, Zona Montañosa',
    price: 390000,
    imageUrl: 'https://images.unsplash.com/photo-1600585154084-4e5fe7c39198',
  },
];

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const propertiesService = app.get(PropertiesService);

  console.log('🌱 Iniciando seed de propiedades...');

  try {
    for (const property of propertiesSeed) {
      await propertiesService.create(property);
      console.log(`✅ Propiedad creada: ${property.name}`);
    }

    console.log(`\n🎉 Seed completado: ${propertiesSeed.length} propiedades creadas`);
  } catch (error) {
    console.error('❌ Error durante el seed:', error);
  } finally {
    await app.close();
  }
}

bootstrap();

