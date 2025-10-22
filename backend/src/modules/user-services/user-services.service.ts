import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service';

export interface UserServiceResponse {
  id: string;
  userId: string;
  serviceId: string;
  packageId: string | null;
  expiresAt: Date;
  credits: number | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  user?: {
    id: string;
    email: string;
    firstName: string | null;
    lastName: string | null;
  };
  service?: {
    id: string;
    name: string;
    category: string;
  };
  package?: {
    id: string;
    name: string;
    credits: number | null;
  };
}

export interface CreateUserServiceDto {
  serviceId: string;
  packageId?: string;
  expiresAt: Date;
  credits?: number;
  isActive?: boolean;
}

export interface UpdateUserServiceDto {
  packageId?: string;
  expiresAt?: Date;
  credits?: number;
  isActive?: boolean;
}

@Injectable()
export class UserServicesService {
  constructor(private prisma: PrismaService) {}

  private validateUuid(id: string): void {
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(id)) {
      throw new BadRequestException(`Invalid UUID format: ${id}`);
    }
  }

  async findAll(
    userId?: string,
    includeRelations: boolean = false
  ): Promise<UserServiceResponse[]> {
    const where = userId ? { userId } : {};

    const userServices = await this.prisma.userService.findMany({
      where,
      select: {
        id: true,
        userId: true,
        serviceId: true,
        packageId: true,
        expiresAt: true,
        credits: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
        ...(includeRelations && {
          user: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
            },
          },
          service: {
            select: {
              id: true,
              name: true,
              category: true,
            },
          },
          package: {
            select: {
              id: true,
              name: true,
              credits: true,
            },
          },
        }),
      },
      orderBy: { createdAt: 'desc' },
    });

    return userServices as UserServiceResponse[];
  }

  async findOne(
    id: string,
    includeRelations: boolean = false
  ): Promise<UserServiceResponse> {
    this.validateUuid(id);

    const userService = await this.prisma.userService.findUnique({
      where: { id },
      select: {
        id: true,
        userId: true,
        serviceId: true,
        packageId: true,
        expiresAt: true,
        credits: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
        ...(includeRelations && {
          user: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
            },
          },
          service: {
            select: {
              id: true,
              name: true,
              category: true,
            },
          },
          package: {
            select: {
              id: true,
              name: true,
              credits: true,
            },
          },
        }),
      },
    });

    if (!userService) {
      throw new NotFoundException(`User service with ID ${id} not found`);
    }

    return userService as UserServiceResponse;
  }

  async create(
    userId: string,
    createUserServiceDto: CreateUserServiceDto
  ): Promise<UserServiceResponse> {
    // Validate service exists
    const service = await this.prisma.service.findUnique({
      where: { id: createUserServiceDto.serviceId },
      select: { id: true, name: true },
    });

    if (!service) {
      throw new BadRequestException('Service not found');
    }

    // Validate package exists if provided
    if (createUserServiceDto.packageId) {
      const packageData = await this.prisma.package.findUnique({
        where: { id: createUserServiceDto.packageId },
        select: { id: true, name: true, credits: true },
      });

      if (!packageData) {
        throw new BadRequestException('Package not found');
      }
    }

    try {
      const userService = await this.prisma.userService.create({
        data: {
          userId,
          serviceId: createUserServiceDto.serviceId,
          packageId: createUserServiceDto.packageId,
          expiresAt: createUserServiceDto.expiresAt,
          credits: createUserServiceDto.credits,
          isActive: createUserServiceDto.isActive ?? true,
        },
        select: {
          id: true,
          userId: true,
          serviceId: true,
          packageId: true,
          expiresAt: true,
          credits: true,
          isActive: true,
          createdAt: true,
          updatedAt: true,
          user: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
            },
          },
          service: {
            select: {
              id: true,
              name: true,
              category: true,
            },
          },
          package: {
            select: {
              id: true,
              name: true,
              credits: true,
            },
          },
        },
      });

      return userService as UserServiceResponse;
    } catch (error: any) {
      if (error.code === 'P2002') {
        throw new BadRequestException(
          'User service combination already exists'
        );
      }
      throw error;
    }
  }

  async update(
    id: string,
    updateUserServiceDto: UpdateUserServiceDto
  ): Promise<UserServiceResponse> {
    this.validateUuid(id);

    // Validate package exists if provided
    if (updateUserServiceDto.packageId) {
      const packageData = await this.prisma.package.findUnique({
        where: { id: updateUserServiceDto.packageId },
        select: { id: true },
      });

      if (!packageData) {
        throw new BadRequestException('Package not found');
      }
    }

    try {
      const userService = await this.prisma.userService.update({
        where: { id },
        data: updateUserServiceDto,
        select: {
          id: true,
          userId: true,
          serviceId: true,
          packageId: true,
          expiresAt: true,
          credits: true,
          isActive: true,
          createdAt: true,
          updatedAt: true,
          user: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
            },
          },
          service: {
            select: {
              id: true,
              name: true,
              category: true,
            },
          },
          package: {
            select: {
              id: true,
              name: true,
              credits: true,
            },
          },
        },
      });

      return userService as UserServiceResponse;
    } catch (error: any) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`User service with ID ${id} not found`);
      }
      throw error;
    }
  }

  async remove(id: string): Promise<void> {
    this.validateUuid(id);

    try {
      await this.prisma.userService.delete({
        where: { id },
      });
    } catch (error: any) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`User service with ID ${id} not found`);
      }
      throw error;
    }
  }

  async findByUserId(
    userId: string,
    includeRelations: boolean = false
  ): Promise<UserServiceResponse[]> {
    return this.findAll(userId, includeRelations);
  }

  async findActiveByUserId(
    userId: string,
    includeRelations: boolean = false
  ): Promise<UserServiceResponse[]> {
    const userServices = await this.prisma.userService.findMany({
      where: {
        userId,
        isActive: true,
        expiresAt: {
          gt: new Date(),
        },
      },
      select: {
        id: true,
        userId: true,
        serviceId: true,
        packageId: true,
        expiresAt: true,
        credits: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
        ...(includeRelations && {
          user: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
            },
          },
          service: {
            select: {
              id: true,
              name: true,
              category: true,
            },
          },
          package: {
            select: {
              id: true,
              name: true,
              credits: true,
            },
          },
        }),
      },
      orderBy: { createdAt: 'desc' },
    });

    return userServices as UserServiceResponse[];
  }
}
