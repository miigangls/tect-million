import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException, BadRequestException } from '@nestjs/common';
import { PropertiesService } from '../../src/modules/properties/properties.service';
import { PropertiesRepository } from '../../src/modules/properties/properties.repository';
import { CreatePropertyDto } from '../../src/modules/properties/dto/create-property.dto';
import { UpdatePropertyDto } from '../../src/modules/properties/dto/update-property.dto';
import { QueryPropertiesDto } from '../../src/modules/properties/dto/query-properties.dto';

describe('PropertiesService', () => {
  let service: PropertiesService;
  let repository: PropertiesRepository;

  const mockProperty = {
    _id: '507f1f77bcf86cd799439011',
    idOwner: '507f1f77bcf86cd799439011',
    name: 'Test Property',
    address: 'Test Address',
    price: 100000,
    imageUrl: 'https://example.com/image.jpg',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockRepository = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PropertiesService,
        {
          provide: PropertiesRepository,
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<PropertiesService>(PropertiesService);
    repository = module.get<PropertiesRepository>(PropertiesRepository);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('debe crear una propiedad exitosamente', async () => {
      const createDto: CreatePropertyDto = {
        idOwner: '507f1f77bcf86cd799439011',
        name: 'Test Property',
        address: 'Test Address',
        price: 100000,
        imageUrl: 'https://example.com/image.jpg',
      };

      mockRepository.create.mockResolvedValue(mockProperty);

      const result = await service.create(createDto);

      expect(repository.create).toHaveBeenCalledWith(createDto);
      expect(result).toEqual(mockProperty);
    });
  });

  describe('findAll', () => {
    it('debe retornar una lista paginada de propiedades', async () => {
      const queryDto: QueryPropertiesDto = {
        page: 1,
        limit: 10,
        sort: '-createdAt',
      };

      const mockResult = {
        data: [mockProperty],
        total: 1,
      };

      mockRepository.findAll.mockResolvedValue(mockResult);

      const result = await service.findAll(queryDto);

      expect(repository.findAll).toHaveBeenCalledWith(queryDto);
      expect(result).toEqual({
        data: mockResult.data,
        total: mockResult.total,
        page: 1,
        limit: 10,
      });
    });

    it('debe lanzar BadRequestException si priceMin > priceMax', async () => {
      const queryDto: QueryPropertiesDto = {
        priceMin: 200000,
        priceMax: 100000,
        page: 1,
        limit: 10,
      };

      await expect(service.findAll(queryDto)).rejects.toThrow(
        BadRequestException,
      );
      expect(repository.findAll).not.toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('debe retornar una propiedad por ID', async () => {
      const id = '507f1f77bcf86cd799439011';
      mockRepository.findOne.mockResolvedValue(mockProperty);

      const result = await service.findOne(id);

      expect(repository.findOne).toHaveBeenCalledWith(id);
      expect(result).toEqual(mockProperty);
    });

    it('debe lanzar NotFoundException si la propiedad no existe', async () => {
      const id = '507f1f77bcf86cd799439011';
      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.findOne(id)).rejects.toThrow(NotFoundException);
      expect(repository.findOne).toHaveBeenCalledWith(id);
    });
  });

  describe('update', () => {
    it('debe actualizar una propiedad exitosamente', async () => {
      const id = '507f1f77bcf86cd799439011';
      const updateDto: UpdatePropertyDto = {
        name: 'Updated Property',
      };

      const updatedProperty = { ...mockProperty, ...updateDto };
      mockRepository.update.mockResolvedValue(updatedProperty);

      const result = await service.update(id, updateDto);

      expect(repository.update).toHaveBeenCalledWith(id, updateDto);
      expect(result).toEqual(updatedProperty);
    });

    it('debe lanzar NotFoundException si la propiedad no existe', async () => {
      const id = '507f1f77bcf86cd799439011';
      const updateDto: UpdatePropertyDto = {
        name: 'Updated Property',
      };

      mockRepository.update.mockResolvedValue(null);

      await expect(service.update(id, updateDto)).rejects.toThrow(
        NotFoundException,
      );
      expect(repository.update).toHaveBeenCalledWith(id, updateDto);
    });
  });

  describe('remove', () => {
    it('debe eliminar una propiedad exitosamente', async () => {
      const id = '507f1f77bcf86cd799439011';
      mockRepository.remove.mockResolvedValue(mockProperty);

      await service.remove(id);

      expect(repository.remove).toHaveBeenCalledWith(id);
    });

    it('debe lanzar NotFoundException si la propiedad no existe', async () => {
      const id = '507f1f77bcf86cd799439011';
      mockRepository.remove.mockResolvedValue(null);

      await expect(service.remove(id)).rejects.toThrow(NotFoundException);
      expect(repository.remove).toHaveBeenCalledWith(id);
    });
  });
});

