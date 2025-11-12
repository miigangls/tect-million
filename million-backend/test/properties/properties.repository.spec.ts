import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PropertiesRepository } from '../../src/modules/properties/properties.repository';
import { Property, PropertyDocument } from '../../src/modules/properties/schemas/property.schema';
import { CreatePropertyDto } from '../../src/modules/properties/dto/create-property.dto';
import { QueryPropertiesDto } from '../../src/modules/properties/dto/query-properties.dto';

describe('PropertiesRepository', () => {
  let repository: PropertiesRepository;
  let model: Model<PropertyDocument>;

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

  const mockModel = {
    new: jest.fn().mockResolvedValue(mockProperty),
    constructor: jest.fn().mockResolvedValue(mockProperty),
    find: jest.fn(),
    findById: jest.fn(),
    findByIdAndUpdate: jest.fn(),
    findByIdAndDelete: jest.fn(),
    countDocuments: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    select: jest.fn(),
    sort: jest.fn(),
    skip: jest.fn(),
    limit: jest.fn(),
    lean: jest.fn(),
    exec: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PropertiesRepository,
        {
          provide: getModelToken(Property.name),
          useValue: mockModel,
        },
      ],
    }).compile();

    repository = module.get<PropertiesRepository>(PropertiesRepository);
    model = module.get<Model<PropertyDocument>>(getModelToken(Property.name));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('debe crear una propiedad', async () => {
      const createDto: CreatePropertyDto = {
        idOwner: '507f1f77bcf86cd799439011',
        name: 'Test Property',
        address: 'Test Address',
        price: 100000,
        imageUrl: 'https://example.com/image.jpg',
      };

      const saveMock = jest.fn().mockResolvedValue(mockProperty);
      mockModel.prototype.save = saveMock;
      jest.spyOn(model, 'create').mockResolvedValue(mockProperty as any);

      const result = await repository.create(createDto);

      expect(model.create).toHaveBeenCalled();
      expect(result).toEqual(mockProperty);
    });
  });

  describe('findAll', () => {
    it('debe retornar propiedades con filtros y paginación', async () => {
      const queryDto: QueryPropertiesDto = {
        name: 'Test',
        page: 1,
        limit: 10,
        sort: '-createdAt',
      };

      const mockQuery = {
        select: jest.fn().mockReturnThis(),
        sort: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        limit: jest.fn().mockReturnThis(),
        lean: jest.fn().mockReturnThis(),
        exec: jest.fn().mockResolvedValue([mockProperty]),
      };

      mockModel.find.mockReturnValue(mockQuery);
      mockModel.countDocuments.mockResolvedValue(1);

      const result = await repository.findAll(queryDto);

      expect(mockModel.find).toHaveBeenCalled();
      expect(result.data).toEqual([mockProperty]);
      expect(result.total).toBe(1);
    });
  });

  describe('findOne', () => {
    it('debe retornar una propiedad por ID', async () => {
      const id = '507f1f77bcf86cd799439011';

      const mockQuery = {
        select: jest.fn().mockReturnThis(),
        exec: jest.fn().mockResolvedValue(mockProperty),
      };

      mockModel.findById.mockReturnValue(mockQuery);

      const result = await repository.findOne(id);

      expect(mockModel.findById).toHaveBeenCalledWith(id);
      expect(result).toEqual(mockProperty);
    });

    it('debe retornar null si la propiedad no existe', async () => {
      const id = '507f1f77bcf86cd799439011';

      const mockQuery = {
        select: jest.fn().mockReturnThis(),
        exec: jest.fn().mockResolvedValue(null),
      };

      mockModel.findById.mockReturnValue(mockQuery);

      const result = await repository.findOne(id);

      expect(result).toBeNull();
    });
  });

  describe('update', () => {
    it('debe actualizar una propiedad', async () => {
      const id = '507f1f77bcf86cd799439011';
      const updateDto = { name: 'Updated Property' };

      const updatedProperty = { ...mockProperty, ...updateDto };

      const mockQuery = {
        select: jest.fn().mockReturnThis(),
        exec: jest.fn().mockResolvedValue(updatedProperty),
      };

      mockModel.findByIdAndUpdate.mockReturnValue(mockQuery);

      const result = await repository.update(id, updateDto);

      expect(mockModel.findByIdAndUpdate).toHaveBeenCalledWith(
        id,
        updateDto,
        { new: true },
      );
      expect(result).toEqual(updatedProperty);
    });
  });

  describe('remove', () => {
    it('debe eliminar una propiedad', async () => {
      const id = '507f1f77bcf86cd799439011';

      const mockQuery = {
        select: jest.fn().mockReturnThis(),
        exec: jest.fn().mockResolvedValue(mockProperty),
      };

      mockModel.findByIdAndDelete.mockReturnValue(mockQuery);

      const result = await repository.remove(id);

      expect(mockModel.findByIdAndDelete).toHaveBeenCalledWith(id);
      expect(result).toEqual(mockProperty);
    });
  });
});

