import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service';

export interface PackageResponse {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number | null;
  duration: number;
  credits: number | null;
  features: any;
  isPopular: boolean;
  isActive: boolean;
  serviceId: string;
  createdAt: Date;
  updatedAt: Date;
  service?: {
    id: string;
    name: string;
    category: string;
  };
}

export interface CreatePackageDto {
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  duration: number;
  credits?: number;
  features: any;
  isPopular?: boolean;
  isActive?: boolean;
  serviceId: string;
}

export interface UpdatePackageDto {
  name?: string;
  description?: string;
  price?: number;
  originalPrice?: number;
  duration?: number;
  credits?: number;
  features?: any;
  isPopular?: boolean;
  isActive?: boolean;
  serviceId?: string;
}

@Injectable()
export class PackagesService {
  constructor(private prisma: PrismaService) {}

  private validateUuid(id: string): void {
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(id)) {
      throw new BadRequestException(`Invalid UUID format: ${id}`);
    }
  }

  async findAll(includeService: boolean = false): Promise<PackageResponse[]> {
    const packages = await this.prisma.package.findMany({
      where: { isActive: true },
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        originalPrice: true,
        duration: true,
        credits: true,
        features: true,
        isPopular: true,
        isActive: true,
        serviceId: true,
        createdAt: true,
        updatedAt: true,
        ...(includeService && {
          service: {
            select: {
              id: true,
              name: true,
              category: true,
            },
          },
        }),
      },
      orderBy: { createdAt: 'desc' },
    });
    return packages.map((pkg) => ({
      ...pkg,
      price: Number(pkg.price),
      originalPrice: pkg.originalPrice ? Number(pkg.originalPrice) : null,
    }));
  }

  async findOne(
    id: string,
    includeService: boolean = false
  ): Promise<PackageResponse> {
    this.validateUuid(id);

    const packageData = await this.prisma.package.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        originalPrice: true,
        duration: true,
        credits: true,
        features: true,
        isPopular: true,
        isActive: true,
        serviceId: true,
        createdAt: true,
        updatedAt: true,
        ...(includeService && {
          service: {
            select: {
              id: true,
              name: true,
              category: true,
            },
          },
        }),
      },
    });

    if (!packageData) {
      throw new NotFoundException(`Package with ID ${id} not found`);
    }

    return {
      ...packageData,
      price: Number(packageData.price),
      originalPrice: packageData.originalPrice
        ? Number(packageData.originalPrice)
        : null,
    };
  }

  async create(createPackageDto: CreatePackageDto): Promise<PackageResponse> {
    try {
      const packageData = await this.prisma.package.create({
        data: {
          name: createPackageDto.name,
          description: createPackageDto.description,
          price: createPackageDto.price,
          originalPrice: createPackageDto.originalPrice,
          duration: createPackageDto.duration,
          credits: createPackageDto.credits,
          features: createPackageDto.features,
          isPopular: createPackageDto.isPopular ?? false,
          isActive: createPackageDto.isActive ?? true,
          serviceId: createPackageDto.serviceId,
        },
        select: {
          id: true,
          name: true,
          description: true,
          price: true,
          originalPrice: true,
          duration: true,
          credits: true,
          features: true,
          isPopular: true,
          isActive: true,
          serviceId: true,
          createdAt: true,
          updatedAt: true,
          service: {
            select: {
              id: true,
              name: true,
              category: true,
            },
          },
        },
      });

      return {
        ...packageData,
        price: Number(packageData.price),
        originalPrice: packageData.originalPrice
          ? Number(packageData.originalPrice)
          : null,
      };
    } catch (error: any) {
      if (error.code === 'P2003') {
        throw new BadRequestException('Invalid service ID provided');
      }
      throw error;
    }
  }

  async update(
    id: string,
    updatePackageDto: UpdatePackageDto
  ): Promise<PackageResponse> {
    this.validateUuid(id);

    try {
      const packageData = await this.prisma.package.update({
        where: { id },
        data: updatePackageDto,
        select: {
          id: true,
          name: true,
          description: true,
          price: true,
          originalPrice: true,
          duration: true,
          credits: true,
          features: true,
          isPopular: true,
          isActive: true,
          serviceId: true,
          createdAt: true,
          updatedAt: true,
          service: {
            select: {
              id: true,
              name: true,
              category: true,
            },
          },
        },
      });

      return {
        ...packageData,
        price: Number(packageData.price),
        originalPrice: packageData.originalPrice
          ? Number(packageData.originalPrice)
          : null,
      };
    } catch (error: any) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`Package with ID ${id} not found`);
      }
      if (error.code === 'P2003') {
        throw new BadRequestException('Invalid service ID provided');
      }
      throw error;
    }
  }

  async remove(id: string): Promise<void> {
    this.validateUuid(id);

    try {
      await this.prisma.package.delete({
        where: { id },
      });
    } catch (error: any) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`Package with ID ${id} not found`);
      }
      throw error;
    }
  }
}
