import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service';
import { ServiceCategory } from '@prisma/client';

export interface ServiceResponse {
  id: string;
  name: string;
  description: string;
  slug: string;
  category: ServiceCategory;
  isActive: boolean;
  features: any;
  createdAt: Date;
  updatedAt: Date;
}

@Injectable()
export class ServicesService {
  constructor(private prisma: PrismaService) {}

  async findAll(): Promise<ServiceResponse[]> {
    return this.prisma.service.findMany({
      select: {
        id: true,
        name: true,
        description: true,
        slug: true,
        category: true,
        isActive: true,
        features: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  async findOne(id: string): Promise<ServiceResponse> {
    const service = await this.prisma.service.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        description: true,
        slug: true,
        category: true,
        isActive: true,
        features: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!service) {
      throw new NotFoundException('Service not found');
    }

    return service;
  }

  async findByCategory(category: string): Promise<ServiceResponse[]> {
    return this.prisma.service.findMany({
      where: {
        category: category as ServiceCategory,
        isActive: true,
      },
      select: {
        id: true,
        name: true,
        description: true,
        slug: true,
        category: true,
        isActive: true,
        features: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }
}
