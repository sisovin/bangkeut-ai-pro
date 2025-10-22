import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  Request,
  ForbiddenException,
} from '@nestjs/common';
import {
  OrdersService,
  OrderResponse,
  CreateOrderDto,
  UpdateOrderDto,
} from './orders.service';
import { JwtAuthGuard } from '../../common/modules/auth/jwt-auth.guard';
import { RolesGuard, Roles } from '../../common/modules/auth/roles.guard';
import {
  IsString,
  IsOptional,
  IsObject,
  IsEnum,
  IsUUID,
} from 'class-validator';
import { OrderStatus, UserRole } from '@prisma/client';

class CreateOrderValidationDto implements CreateOrderDto {
  @IsUUID()
  packageId!: string;
}

class UpdateOrderValidationDto implements UpdateOrderDto {
  @IsOptional()
  @IsEnum(OrderStatus)
  status?: OrderStatus;

  @IsOptional()
  @IsObject()
  metadata?: any;
}

@Controller('orders')
@UseGuards(JwtAuthGuard, RolesGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  async findAll(
    @Request() req: any,
    @Query('includeRelations') includeRelations?: string
  ): Promise<OrderResponse[]> {
    const include = includeRelations === 'true';
    return this.ordersService.findByUserId(req.user.id, include);
  }

  @Get(':id')
  async findOne(
    @Param('id') id: string,
    @Request() req: any,
    @Query('includeRelations') includeRelations?: string
  ): Promise<OrderResponse> {
    const include = includeRelations === 'true';
    const order = await this.ordersService.findOne(id, include);

    // Check if user owns this order or is admin
    if (
      order.userId !== req.user.id &&
      req.user.role !== UserRole.ADMIN &&
      req.user.role !== UserRole.SUPER_ADMIN
    ) {
      throw new ForbiddenException('Access denied');
    }

    return order;
  }

  @Post()
  async create(
    @Request() req: any,
    @Body() createOrderDto: CreateOrderValidationDto
  ): Promise<OrderResponse> {
    return this.ordersService.create(req.user.id, createOrderDto);
  }

  @Patch(':id')
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN)
  async update(
    @Param('id') id: string,
    @Body() updateOrderDto: UpdateOrderValidationDto
  ): Promise<OrderResponse> {
    return this.ordersService.update(id, updateOrderDto);
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN)
  async remove(@Param('id') id: string): Promise<void> {
    return this.ordersService.remove(id);
  }
}
