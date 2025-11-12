import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Property, PropertyDocument } from './schemas/property.schema';
import { CreatePropertyDto } from './dto/create-property.dto';
import { UpdatePropertyDto } from './dto/update-property.dto';
import { QueryPropertiesDto } from './dto/query-properties.dto';

@Injectable()
export class PropertiesRepository {
  constructor(
    @InjectModel(Property.name)
    private propertyModel: Model<PropertyDocument>,
  ) {}

  async create(createPropertyDto: CreatePropertyDto): Promise<PropertyDocument> {
    const createdProperty = new this.propertyModel(createPropertyDto);
    return createdProperty.save();
  }

  async findAll(queryDto: QueryPropertiesDto): Promise<{
    data: PropertyDocument[];
    total: number;
  }> {
    const {
      name,
      address,
      priceMin,
      priceMax,
      page = 1,
      limit = 10,
      sort = '-createdAt',
    } = queryDto;

    const filter: any = {};

    if (name) {
      filter.name = { $regex: name, $options: 'i' };
    }

    if (address) {
      filter.address = { $regex: address, $options: 'i' };
    }

    if (priceMin !== undefined || priceMax !== undefined) {
      filter.price = {};
      if (priceMin !== undefined) {
        filter.price.$gte = priceMin;
      }
      if (priceMax !== undefined) {
        filter.price.$lte = priceMax;
      }
    }

    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.propertyModel
        .find(filter)
        .select('-__v')
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .lean()
        .exec(),
      this.propertyModel.countDocuments(filter).exec(),
    ]);

    return { data: data as PropertyDocument[], total };
  }

  async findOne(id: string): Promise<PropertyDocument | null> {
    return this.propertyModel.findById(id).select('-__v').exec();
  }

  async update(
    id: string,
    updatePropertyDto: UpdatePropertyDto,
  ): Promise<PropertyDocument | null> {
    return this.propertyModel
      .findByIdAndUpdate(id, updatePropertyDto, { new: true })
      .select('-__v')
      .exec();
  }

  async remove(id: string): Promise<PropertyDocument | null> {
    return this.propertyModel.findByIdAndDelete(id).select('-__v').exec();
  }
}

