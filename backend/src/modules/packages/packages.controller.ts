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
} from '@nestjs/common';
import {
  PackagesService,
  PackageResponse,
  CreatePackageDto,
  UpdatePackageDto,
} from './packages.service';
import { JwtAuthGuard } from '../../common/modules/auth/jwt-auth.guard';
import { RolesGuard, Roles } from '../../common/modules/auth/roles.guard';
import {
  IsString,
  IsNumber,
  IsOptional,
  IsBoolean,
  IsObject,
  IsUUID,
  Min,
  IsPositive,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { UserRole } from '@prisma/client';

class CreatePackageValidationDto {
  @IsString()
  name!: string;

  @IsString()
  description!: string;

  @IsNumber()
  @IsPositive()
  @Transform(({ value }) => parseFloat(value))
  price!: number;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  @Transform(({ value }) => (value ? parseFloat(value) : undefined))
  originalPrice?: number;

  @IsNumber()
  @Min(1)
  @Transform(({ value }) => parseInt(value))
  duration!: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Transform(({ value }) => (value ? parseInt(value) : undefined))
  credits?: number;

  @IsObject()
  features!: any;

  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === 'true' || value === true)
  isPopular?: boolean;

  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === 'true' || value === true)
  isActive?: boolean;

  @IsUUID()
  serviceId!: string;
}

class UpdatePackageValidationDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  @Transform(({ value }) => parseFloat(value))
  price?: number;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  @Transform(({ value }) => (value ? parseFloat(value) : undefined))
  originalPrice?: number;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Transform(({ value }) => parseInt(value))
  duration?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Transform(({ value }) => (value ? parseInt(value) : undefined))
  credits?: number;

  @IsOptional()
  @IsObject()
  features?: any;

  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === 'true' || value === true)
  isPopular?: boolean;

  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === 'true' || value === true)
  isActive?: boolean;

  @IsOptional()
  @IsUUID()
  serviceId?: string;
}

@Controller('packages')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PackagesController {
  constructor(private readonly packagesService: PackagesService) {}

  @Get()
  async findAll(
    @Query('includeService') includeService?: string
  ): Promise<PackageResponse[]> {
    const include = includeService === 'true';
    return this.packagesService.findAll(include);
  }

  @Get(':id')
  async findOne(
    @Param('id') id: string,
    @Query('includeService') includeService?: string
  ): Promise<PackageResponse> {
    const include = includeService === 'true';
    return this.packagesService.findOne(id, include);
  }

  @Post()
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN)
  async create(
    @Body() createPackageDto: CreatePackageValidationDto
  ): Promise<PackageResponse> {
    return this.packagesService.create(createPackageDto);
  }

  @Patch(':id')
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN)
  async update(
    @Param('id') id: string,
    @Body() updatePackageDto: UpdatePackageValidationDto
  ): Promise<PackageResponse> {
    return this.packagesService.update(id, updatePackageDto);
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN)
  async remove(@Param('id') id: string): Promise<void> {
    return this.packagesService.remove(id);
  }
}
