import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PropertiesRepository } from './properties.repository';
import { CreatePropertyDto } from './dto/create-property.dto';
import { UpdatePropertyDto } from './dto/update-property.dto';
import { QueryPropertiesDto } from './dto/query-properties.dto';
import { PropertyDocument } from './schemas/property.schema';

@Injectable()
export class PropertiesService {
  constructor(private readonly propertiesRepository: PropertiesRepository) {}

  async create(createPropertyDto: CreatePropertyDto): Promise<PropertyDocument> {
    return this.propertiesRepository.create(createPropertyDto);
  }

  async findAll(queryDto: QueryPropertiesDto): Promise<{
    data: PropertyDocument[];
    total: number;
    page: number;
    limit: number;
  }> {
    const { page = 1, limit = 10 } = queryDto;

    // Validar que priceMin <= priceMax si ambos están presentes
    if (
      queryDto.priceMin !== undefined &&
      queryDto.priceMax !== undefined &&
      queryDto.priceMin > queryDto.priceMax
    ) {
      throw new BadRequestException(
        'priceMin debe ser menor o igual a priceMax',
      );
    }

    const { data, total } = await this.propertiesRepository.findAll(queryDto);

    return {
      data,
      total,
      page: Number(page),
      limit: Number(limit),
    };
  }

  async findOne(id: string): Promise<PropertyDocument> {
    const property = await this.propertiesRepository.findOne(id);
    if (!property) {
      throw new NotFoundException(`Propiedad con ID ${id} no encontrada`);
    }
    return property;
  }

  async update(
    id: string,
    updatePropertyDto: UpdatePropertyDto,
  ): Promise<PropertyDocument> {
    const property = await this.propertiesRepository.update(id, updatePropertyDto);
    if (!property) {
      throw new NotFoundException(`Propiedad con ID ${id} no encontrada`);
    }
    return property;
  }

  async remove(id: string): Promise<void> {
    const property = await this.propertiesRepository.remove(id);
    if (!property) {
      throw new NotFoundException(`Propiedad con ID ${id} no encontrada`);
    }
  }
}

