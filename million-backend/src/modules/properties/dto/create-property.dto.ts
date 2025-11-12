import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsUrl, IsNotEmpty, Min } from 'class-validator';

export class CreatePropertyDto {
  @ApiProperty({
    description: 'ID del propietario',
    example: '507f1f77bcf86cd799439011',
  })
  @IsString()
  @IsNotEmpty()
  idOwner: string;

  @ApiProperty({
    description: 'Nombre de la propiedad',
    example: 'Casa moderna en el centro',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'Dirección de la propiedad',
    example: 'Calle Principal 123, Ciudad',
  })
  @IsString()
  @IsNotEmpty()
  address: string;

  @ApiProperty({
    description: 'Precio de la propiedad',
    example: 250000,
    minimum: 0,
  })
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({
    description: 'URL de la imagen de la propiedad',
    example: 'https://example.com/image.jpg',
  })
  @IsUrl()
  @IsNotEmpty()
  imageUrl: string;
}

