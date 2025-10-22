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
  PaymentsService,
  PaymentResponse,
  CreatePaymentDto,
  UpdatePaymentDto,
} from './payments.service';
import { JwtAuthGuard } from '../../common/modules/auth/jwt-auth.guard';
import { RolesGuard, Roles } from '../../common/modules/auth/roles.guard';
import {
  IsString,
  IsOptional,
  IsNumber,
  IsEnum,
  IsObject,
  IsUUID,
  IsPositive,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { PaymentStatus, PaymentMethod, UserRole } from '@prisma/client';

class CreatePaymentValidationDto implements CreatePaymentDto {
  @IsUUID()
  orderId!: string;

  @IsNumber()
  @IsPositive()
  @Transform(({ value }) => parseFloat(value))
  amount!: number;

  @IsOptional()
  @IsString()
  currency?: string;

  @IsEnum(PaymentMethod)
  method!: PaymentMethod;

  @IsOptional()
  @IsString()
  stripePaymentIntentId?: string;

  @IsOptional()
  @IsObject()
  metadata?: any;
}

class UpdatePaymentValidationDto implements UpdatePaymentDto {
  @IsOptional()
  @IsEnum(PaymentStatus)
  status?: PaymentStatus;

  @IsOptional()
  @IsString()
  stripePaymentIntentId?: string;

  @IsOptional()
  @IsObject()
  metadata?: any;
}

@Controller('payments')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Get()
  async findAll(
    @Request() req: any,
    @Query('includeRelations') includeRelations?: string
  ): Promise<PaymentResponse[]> {
    const include = includeRelations === 'true';
    return this.paymentsService.findByUserId(req.user.id, include);
  }

  @Get(':id')
  async findOne(
    @Param('id') id: string,
    @Request() req: any,
    @Query('includeRelations') includeRelations?: string
  ): Promise<PaymentResponse> {
    const include = includeRelations === 'true';
    const payment = await this.paymentsService.findOne(id, include);

    // Check if user owns this payment or is admin
    if (
      payment.userId !== req.user.id &&
      req.user.role !== UserRole.ADMIN &&
      req.user.role !== UserRole.SUPER_ADMIN
    ) {
      throw new ForbiddenException('Access denied');
    }

    return payment;
  }

  @Post()
  async create(
    @Request() req: any,
    @Body() createPaymentDto: CreatePaymentValidationDto
  ): Promise<PaymentResponse> {
    return this.paymentsService.create(createPaymentDto);
  }

  @Patch(':id')
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN)
  async update(
    @Param('id') id: string,
    @Body() updatePaymentDto: UpdatePaymentValidationDto
  ): Promise<PaymentResponse> {
    return this.paymentsService.update(id, updatePaymentDto);
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN)
  async remove(@Param('id') id: string): Promise<void> {
    return this.paymentsService.remove(id);
  }
}
