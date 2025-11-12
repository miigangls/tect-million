import { Test, TestingModule } from '@nestjs/testing';
import { PropertiesController } from '../../src/modules/properties/properties.controller';
import { PropertiesService } from '../../src/modules/properties/properties.service';
import { CreatePropertyDto } from '../../src/modules/properties/dto/create-property.dto';
import { UpdatePropertyDto } from '../../src/modules/properties/dto/update-property.dto';

describe('PropertiesController', () => {
  let controller: PropertiesController;
  let service: PropertiesService;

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

  const mockService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PropertiesController],
      providers: [
        {
          provide: PropertiesService,
          useValue: mockService,
        },
      ],
    }).compile();

    controller = module.get<PropertiesController>(PropertiesController);
    service = module.get<PropertiesService>(PropertiesService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('debe crear una propiedad y retornar 201', async () => {
      const createDto: CreatePropertyDto = {
        idOwner: '507f1f77bcf86cd799439011',
        name: 'Test Property',
        address: 'Test Address',
        price: 100000,
        imageUrl: 'https://example.com/image.jpg',
      };

      mockService.create.mockResolvedValue(mockProperty);

      const result = await controller.create(createDto);

      expect(service.create).toHaveBeenCalledWith(createDto);
      expect(result).toEqual(mockProperty);
    });
  });

  describe('findAll', () => {
    it('debe retornar una lista paginada de propiedades', async () => {
      const queryDto = {
        page: 1,
        limit: 10,
        sort: '-createdAt',
      };

      const mockResult = {
        data: [mockProperty],
        total: 1,
        page: 1,
        limit: 10,
      };

      mockService.findAll.mockResolvedValue(mockResult);

      const result = await controller.findAll(queryDto);

      expect(service.findAll).toHaveBeenCalledWith(queryDto);
      expect(result).toEqual(mockResult);
    });
  });

  describe('findOne', () => {
    it('debe retornar una propiedad por ID', async () => {
      const id = '507f1f77bcf86cd799439011';
      mockService.findOne.mockResolvedValue(mockProperty);

      const result = await controller.findOne(id);

      expect(service.findOne).toHaveBeenCalledWith(id);
      expect(result).toEqual(mockProperty);
    });
  });

  describe('update', () => {
    it('debe actualizar una propiedad', async () => {
      const id = '507f1f77bcf86cd799439011';
      const updateDto: UpdatePropertyDto = {
        name: 'Updated Property',
      };

      const updatedProperty = { ...mockProperty, ...updateDto };
      mockService.update.mockResolvedValue(updatedProperty);

      const result = await controller.update(id, updateDto);

      expect(service.update).toHaveBeenCalledWith(id, updateDto);
      expect(result).toEqual(updatedProperty);
    });
  });

  describe('remove', () => {
    it('debe eliminar una propiedad y retornar 204', async () => {
      const id = '507f1f77bcf86cd799439011';
      mockService.remove.mockResolvedValue(undefined);

      await controller.remove(id);

      expect(service.remove).toHaveBeenCalledWith(id);
    });
  });
});

