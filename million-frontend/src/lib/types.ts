export type Property = {
  _id: string;
  idOwner: string;
  name: string;
  address: string;
  price: number;
  imageUrl: string;
  createdAt?: string;
  updatedAt?: string;
};

export type Paginated<T> = {
  data: T[];
  total: number;
  page: number;
  limit: number;
};

export type PropertiesQuery = {
  name?: string;
  address?: string;
  priceMin?: number;
  priceMax?: number;
  page?: number;
  limit?: number;
  sort?: string;
};

