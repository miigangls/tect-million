import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { PropertiesService } from './properties.service';
import { CreatePropertyDto } from './dto/create-property.dto';
import { UpdatePropertyDto } from './dto/update-property.dto';
import { QueryPropertiesDto } from './dto/query-properties.dto';
import {
  PropertyResponseDto,
  PaginatedPropertiesResponseDto,
} from './dto/property-response.dto';

@ApiTags('Properties')
@Controller('properties')
export class PropertiesController {
  constructor(private readonly propertiesService: PropertiesService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva propiedad' })
  @ApiResponse({
    status: 201,
    description: 'Propiedad creada exitosamente',
    type: PropertyResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  async create(@Body() createPropertyDto: CreatePropertyDto) {
    return this.propertiesService.create(createPropertyDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todas las propiedades con filtros opcionales' })
  @ApiResponse({
    status: 200,
    description: 'Lista de propiedades paginada',
    type: PaginatedPropertiesResponseDto,
  })
  async findAll(@Query() queryDto: QueryPropertiesDto) {
    return this.propertiesService.findAll(queryDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una propiedad por ID' })
  @ApiParam({ name: 'id', description: 'ID de la propiedad' })
  @ApiResponse({
    status: 200,
    description: 'Propiedad encontrada',
    type: PropertyResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Propiedad no encontrada' })
  async findOne(@Param('id') id: string) {
    return this.propertiesService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar una propiedad' })
  @ApiParam({ name: 'id', description: 'ID de la propiedad' })
  @ApiResponse({
    status: 200,
    description: 'Propiedad actualizada exitosamente',
    type: PropertyResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Propiedad no encontrada' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  async update(
    @Param('id') id: string,
    @Body() updatePropertyDto: UpdatePropertyDto,
  ) {
    return this.propertiesService.update(id, updatePropertyDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar una propiedad' })
  @ApiParam({ name: 'id', description: 'ID de la propiedad' })
  @ApiResponse({ status: 204, description: 'Propiedad eliminada exitosamente' })
  @ApiResponse({ status: 404, description: 'Propiedad no encontrada' })
  async remove(@Param('id') id: string) {
    await this.propertiesService.remove(id);
  }
}

