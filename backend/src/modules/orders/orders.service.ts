import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service';
import { OrderStatus } from '@prisma/client';

export interface OrderResponse {
  id: string;
  userId: string;
  packageId: string;
  status: OrderStatus;
  amount: number;
  currency: string;
  metadata: any;
  createdAt: Date;
  updatedAt: Date;
  user?: {
    id: string;
    email: string;
    firstName: string | null;
    lastName: string | null;
  };
  package?: {
    id: string;
    name: string;
    price: number;
  };
  payment?: {
    id: string;
    status: string;
    method: string;
  };
}

export interface CreateOrderDto {
  packageId: string;
}

export interface UpdateOrderDto {
  status?: OrderStatus;
  metadata?: any;
}

@Injectable()
export class OrdersService {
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
  ): Promise<OrderResponse[]> {
    const where = userId ? { userId } : {};

    const orders = await this.prisma.order.findMany({
      where,
      select: {
        id: true,
        userId: true,
        packageId: true,
        status: true,
        amount: true,
        currency: true,
        metadata: true,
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
          package: {
            select: {
              id: true,
              name: true,
              price: true,
            },
          },
          payment: {
            select: {
              id: true,
              status: true,
              method: true,
            },
          },
        }),
      },
      orderBy: { createdAt: 'desc' },
    });

    return orders.map((order) => ({
      ...order,
      amount: Number(order.amount),
      ...(includeRelations &&
        order.package && {
          package: {
            id: order.package.id,
            name: order.package.name,
            price: Number(order.package.price),
          },
        }),
      ...(includeRelations &&
        order.payment && {
          payment: {
            id: order.payment.id,
            status: order.payment.status as string,
            method: order.payment.method as string,
          },
        }),
    })) as OrderResponse[];
  }

  async findOne(
    id: string,
    includeRelations: boolean = false
  ): Promise<OrderResponse> {
    this.validateUuid(id);

    const order = await this.prisma.order.findUnique({
      where: { id },
      select: {
        id: true,
        userId: true,
        packageId: true,
        status: true,
        amount: true,
        currency: true,
        metadata: true,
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
          package: {
            select: {
              id: true,
              name: true,
              price: true,
            },
          },
          payment: {
            select: {
              id: true,
              status: true,
              method: true,
            },
          },
        }),
      },
    });

    if (!order) {
      throw new NotFoundException(`Order with ID ${id} not found`);
    }

    return {
      ...order,
      amount: Number(order.amount),
      ...(includeRelations &&
        order.package && {
          package: {
            id: order.package.id,
            name: order.package.name,
            price: Number(order.package.price),
          },
        }),
      ...(includeRelations &&
        order.payment && {
          payment: {
            id: order.payment.id,
            status: order.payment.status as string,
            method: order.payment.method as string,
          },
        }),
    } as OrderResponse;
  }

  async create(
    userId: string,
    createOrderDto: CreateOrderDto
  ): Promise<OrderResponse> {
    this.validateUuid(createOrderDto.packageId);

    // Get package details to calculate amount
    const packageData = await this.prisma.package.findUnique({
      where: { id: createOrderDto.packageId },
      select: {
        id: true,
        name: true,
        price: true,
        isActive: true,
      },
    });

    if (!packageData) {
      throw new BadRequestException('Package not found');
    }

    if (!packageData.isActive) {
      throw new BadRequestException('Package is not active');
    }

    try {
      const order = await this.prisma.order.create({
        data: {
          userId,
          packageId: createOrderDto.packageId,
          amount: packageData.price,
          status: OrderStatus.PENDING,
        },
        select: {
          id: true,
          userId: true,
          packageId: true,
          status: true,
          amount: true,
          currency: true,
          metadata: true,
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
          package: {
            select: {
              id: true,
              name: true,
              price: true,
            },
          },
        },
      });

      return {
        ...order,
        amount: Number(order.amount),
        package: {
          ...order.package,
          price: Number(order.package.price),
        },
        payment: undefined,
      } as OrderResponse;
    } catch (error: any) {
      if (error.code === 'P2003') {
        throw new BadRequestException('Invalid package ID provided');
      }
      throw error;
    }
  }

  async update(
    id: string,
    updateOrderDto: UpdateOrderDto
  ): Promise<OrderResponse> {
    this.validateUuid(id);

    try {
      const order = await this.prisma.order.update({
        where: { id },
        data: updateOrderDto,
        select: {
          id: true,
          userId: true,
          packageId: true,
          status: true,
          amount: true,
          currency: true,
          metadata: true,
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
          package: {
            select: {
              id: true,
              name: true,
              price: true,
            },
          },
          payment: {
            select: {
              id: true,
              status: true,
              method: true,
            },
          },
        },
      });

      return {
        ...order,
        amount: Number(order.amount),
        package: {
          ...order.package,
          price: Number(order.package.price),
        },
        payment: order.payment
          ? {
              id: order.payment.id,
              status: order.payment.status as string,
              method: order.payment.method as string,
            }
          : undefined,
      } as OrderResponse;
    } catch (error: any) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`Order with ID ${id} not found`);
      }
      throw error;
    }
  }

  async remove(id: string): Promise<void> {
    this.validateUuid(id);

    try {
      await this.prisma.order.delete({
        where: { id },
      });
    } catch (error: any) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`Order with ID ${id} not found`);
      }
      throw error;
    }
  }

  async findByUserId(
    userId: string,
    includeRelations: boolean = false
  ): Promise<OrderResponse[]> {
    return this.findAll(userId, includeRelations);
  }
}
