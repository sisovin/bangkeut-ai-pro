import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service';
import { PaymentStatus, PaymentMethod } from '@prisma/client';

export interface PaymentResponse {
  id: string;
  orderId: string;
  userId: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  method: PaymentMethod;
  stripePaymentIntentId: string | null;
  metadata: any;
  createdAt: Date;
  updatedAt: Date;
  order?: {
    id: string;
    status: string;
    amount: number;
  };
  user?: {
    id: string;
    email: string;
    firstName: string | null;
    lastName: string | null;
  };
}

export interface CreatePaymentDto {
  orderId: string;
  amount: number;
  currency?: string;
  method: PaymentMethod;
  stripePaymentIntentId?: string;
  metadata?: any;
}

export interface UpdatePaymentDto {
  status?: PaymentStatus;
  stripePaymentIntentId?: string;
  metadata?: any;
}

@Injectable()
export class PaymentsService {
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
  ): Promise<PaymentResponse[]> {
    const where = userId ? { userId } : {};

    const payments = await this.prisma.payment.findMany({
      where,
      select: {
        id: true,
        orderId: true,
        userId: true,
        amount: true,
        currency: true,
        status: true,
        method: true,
        stripePaymentIntentId: true,
        metadata: true,
        createdAt: true,
        updatedAt: true,
        ...(includeRelations && {
          order: {
            select: {
              id: true,
              status: true,
              amount: true,
            },
          },
          user: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
            },
          },
        }),
      },
      orderBy: { createdAt: 'desc' },
    });

    return payments.map((payment) => ({
      ...payment,
      amount: Number(payment.amount),
      ...(includeRelations &&
        payment.order && {
          order: {
            id: payment.order.id,
            status: payment.order.status as string,
            amount: Number(payment.order.amount),
          },
        }),
    })) as PaymentResponse[];
  }

  async findOne(
    id: string,
    includeRelations: boolean = false
  ): Promise<PaymentResponse> {
    this.validateUuid(id);

    const payment = await this.prisma.payment.findUnique({
      where: { id },
      select: {
        id: true,
        orderId: true,
        userId: true,
        amount: true,
        currency: true,
        status: true,
        method: true,
        stripePaymentIntentId: true,
        metadata: true,
        createdAt: true,
        updatedAt: true,
        ...(includeRelations && {
          order: {
            select: {
              id: true,
              status: true,
              amount: true,
            },
          },
          user: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
            },
          },
        }),
      },
    });

    if (!payment) {
      throw new NotFoundException(`Payment with ID ${id} not found`);
    }

    return {
      ...payment,
      amount: Number(payment.amount),
      ...(includeRelations &&
        payment.order && {
          order: {
            id: payment.order.id,
            status: payment.order.status as string,
            amount: Number(payment.order.amount),
          },
        }),
    } as PaymentResponse;
  }

  async create(createPaymentDto: CreatePaymentDto): Promise<PaymentResponse> {
    // Validate order exists and belongs to user
    const order = await this.prisma.order.findUnique({
      where: { id: createPaymentDto.orderId },
      select: {
        id: true,
        userId: true,
        amount: true,
        status: true,
      },
    });

    if (!order) {
      throw new BadRequestException('Order not found');
    }

    // Check if payment already exists for this order
    const existingPayment = await this.prisma.payment.findUnique({
      where: { orderId: createPaymentDto.orderId },
    });

    if (existingPayment) {
      throw new BadRequestException('Payment already exists for this order');
    }

    try {
      const payment = await this.prisma.payment.create({
        data: {
          orderId: createPaymentDto.orderId,
          userId: order.userId,
          amount: createPaymentDto.amount,
          currency: createPaymentDto.currency || 'USD',
          status: PaymentStatus.PENDING,
          method: createPaymentDto.method,
          stripePaymentIntentId: createPaymentDto.stripePaymentIntentId,
          metadata: createPaymentDto.metadata,
        },
        select: {
          id: true,
          orderId: true,
          userId: true,
          amount: true,
          currency: true,
          status: true,
          method: true,
          stripePaymentIntentId: true,
          metadata: true,
          createdAt: true,
          updatedAt: true,
          order: {
            select: {
              id: true,
              status: true,
              amount: true,
            },
          },
          user: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
            },
          },
        },
      });

      return {
        ...payment,
        amount: Number(payment.amount),
        order: {
          id: payment.order.id,
          status: payment.order.status as string,
          amount: Number(payment.order.amount),
        },
      } as PaymentResponse;
    } catch (error: any) {
      if (error.code === 'P2002') {
        throw new BadRequestException('Payment already exists for this order');
      }
      throw error;
    }
  }

  async update(
    id: string,
    updatePaymentDto: UpdatePaymentDto
  ): Promise<PaymentResponse> {
    this.validateUuid(id);

    try {
      const payment = await this.prisma.payment.update({
        where: { id },
        data: updatePaymentDto,
        select: {
          id: true,
          orderId: true,
          userId: true,
          amount: true,
          currency: true,
          status: true,
          method: true,
          stripePaymentIntentId: true,
          metadata: true,
          createdAt: true,
          updatedAt: true,
          order: {
            select: {
              id: true,
              status: true,
              amount: true,
            },
          },
          user: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
            },
          },
        },
      });

      return {
        ...payment,
        amount: Number(payment.amount),
        order: {
          id: payment.order.id,
          status: payment.order.status as string,
          amount: Number(payment.order.amount),
        },
      } as PaymentResponse;
    } catch (error: any) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`Payment with ID ${id} not found`);
      }
      throw error;
    }
  }

  async remove(id: string): Promise<void> {
    this.validateUuid(id);

    try {
      await this.prisma.payment.delete({
        where: { id },
      });
    } catch (error: any) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`Payment with ID ${id} not found`);
      }
      throw error;
    }
  }

  async findByUserId(
    userId: string,
    includeRelations: boolean = false
  ): Promise<PaymentResponse[]> {
    return this.findAll(userId, includeRelations);
  }
}
