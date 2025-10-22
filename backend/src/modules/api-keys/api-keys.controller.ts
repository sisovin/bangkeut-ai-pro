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
} from '@nestjs/common';
import {
  ApiKeysService,
  ApiKeyResponse,
  CreateApiKeyDto,
  UpdateApiKeyDto,
} from './api-keys.service';
import { JwtAuthGuard } from '../../common/modules/auth/jwt-auth.guard';
import { RolesGuard, Roles } from '../../common/modules/auth/roles.guard';
import { IsString, IsOptional, IsBoolean, IsUUID } from 'class-validator';
import { User } from '@prisma/client';

class CreateApiKeyValidationDto {
  @IsString()
  name!: string;
}

class UpdateApiKeyValidationDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

@Controller('api-keys')
@UseGuards(JwtAuthGuard)
export class ApiKeysController {
  constructor(private readonly apiKeysService: ApiKeysService) {}

  @Post()
  async create(
    @Body() createApiKeyDto: CreateApiKeyValidationDto,
    @Request() req: { user: User }
  ): Promise<ApiKeyResponse> {
    return this.apiKeysService.create(createApiKeyDto, req.user);
  }

  @Get()
  async findAll(
    @Query('includeUser') includeUser: string,
    @Request() req: { user: User }
  ): Promise<ApiKeyResponse[]> {
    const includeUserBool = includeUser === 'true';
    return this.apiKeysService.findAll(req.user, includeUserBool);
  }

  @Get(':id')
  async findOne(
    @Param('id') id: string,
    @Query('includeUser') includeUser: string,
    @Request() req: { user: User }
  ): Promise<ApiKeyResponse> {
    const includeUserBool = includeUser === 'true';
    return this.apiKeysService.findOne(id, req.user, includeUserBool);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateApiKeyDto: UpdateApiKeyValidationDto,
    @Request() req: { user: User }
  ): Promise<ApiKeyResponse> {
    return this.apiKeysService.update(id, updateApiKeyDto, req.user);
  }

  @Delete(':id')
  async remove(
    @Param('id') id: string,
    @Request() req: { user: User }
  ): Promise<void> {
    return this.apiKeysService.remove(id, req.user);
  }
}
