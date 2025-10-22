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
  UserServicesService,
  UserServiceResponse,
  CreateUserServiceDto,
  UpdateUserServiceDto,
} from './user-services.service';
import { JwtAuthGuard } from '../../common/modules/auth/jwt-auth.guard';
import { RolesGuard, Roles } from '../../common/modules/auth/roles.guard';
import {
  IsString,
  IsOptional,
  IsDateString,
  IsNumber,
  IsBoolean,
  IsUUID,
  Min,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { UserRole } from '@prisma/client';

class CreateUserServiceValidationDto implements CreateUserServiceDto {
  @IsUUID()
  serviceId!: string;

  @IsOptional()
  @IsUUID()
  packageId?: string;

  @IsDateString()
  @Transform(({ value }) => new Date(value))
  expiresAt!: Date;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Transform(({ value }) => (value ? parseInt(value) : undefined))
  credits?: number;

  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === 'true' || value === true)
  isActive?: boolean;
}

class UpdateUserServiceValidationDto implements UpdateUserServiceDto {
  @IsOptional()
  @IsUUID()
  packageId?: string;

  @IsOptional()
  @IsDateString()
  @Transform(({ value }) => new Date(value))
  expiresAt?: Date;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Transform(({ value }) => (value ? parseInt(value) : undefined))
  credits?: number;

  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === 'true' || value === true)
  isActive?: boolean;
}

@Controller('user-services')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UserServicesController {
  constructor(private readonly userServicesService: UserServicesService) {}

  @Get()
  async findAll(
    @Request() req: any,
    @Query('includeRelations') includeRelations?: string,
    @Query('activeOnly') activeOnly?: string
  ): Promise<UserServiceResponse[]> {
    const include = includeRelations === 'true';
    const active = activeOnly === 'true';

    if (active) {
      return this.userServicesService.findActiveByUserId(req.user.id, include);
    }

    return this.userServicesService.findByUserId(req.user.id, include);
  }

  @Get(':id')
  async findOne(
    @Param('id') id: string,
    @Request() req: any,
    @Query('includeRelations') includeRelations?: string
  ): Promise<UserServiceResponse> {
    const include = includeRelations === 'true';
    const userService = await this.userServicesService.findOne(id, include);

    // Check if user owns this service or is admin
    if (
      userService.userId !== req.user.id &&
      req.user.role !== UserRole.ADMIN &&
      req.user.role !== UserRole.SUPER_ADMIN
    ) {
      throw new ForbiddenException('Access denied');
    }

    return userService;
  }

  @Post()
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN)
  async create(
    @Request() req: any,
    @Body() createUserServiceDto: CreateUserServiceValidationDto
  ): Promise<UserServiceResponse> {
    return this.userServicesService.create(req.user.id, createUserServiceDto);
  }

  @Patch(':id')
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN)
  async update(
    @Param('id') id: string,
    @Body() updateUserServiceDto: UpdateUserServiceValidationDto
  ): Promise<UserServiceResponse> {
    return this.userServicesService.update(id, updateUserServiceDto);
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN)
  async remove(@Param('id') id: string): Promise<void> {
    return this.userServicesService.remove(id);
  }
}
