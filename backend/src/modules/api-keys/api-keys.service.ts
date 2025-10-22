import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service';
import { User } from '@prisma/client';

export interface ApiKeyResponse {
  id: string;
  userId: string;
  name: string;
  key: string;
  prefix: string;
  lastUsed: Date | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  user?: {
    id: string;
    email: string;
    firstName: string | null;
    lastName: string | null;
  };
}

export interface CreateApiKeyDto {
  name: string;
}

export interface UpdateApiKeyDto {
  name?: string;
  isActive?: boolean;
}

@Injectable()
export class ApiKeysService {
  constructor(private prisma: PrismaService) {}

  private validateUuid(id: string): void {
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(id)) {
      throw new BadRequestException(`Invalid UUID format: ${id}`);
    }
  }

  private generateApiKey(): string {
    const chars =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < 32; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  private generatePrefix(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let result = '';
    for (let i = 0; i < 4; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  async findAll(
    user: User,
    includeUser: boolean = false
  ): Promise<ApiKeyResponse[]> {
    const apiKeys = await this.prisma.apiKey.findMany({
      where: { userId: user.id },
      select: {
        id: true,
        userId: true,
        name: true,
        key: true,
        prefix: true,
        lastUsed: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
        ...(includeUser && {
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
    return apiKeys;
  }

  async findOne(
    id: string,
    user: User,
    includeUser: boolean = false
  ): Promise<ApiKeyResponse> {
    this.validateUuid(id);

    const apiKey = await this.prisma.apiKey.findUnique({
      where: { id },
      select: {
        id: true,
        userId: true,
        name: true,
        key: true,
        prefix: true,
        lastUsed: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
        ...(includeUser && {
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

    if (!apiKey) {
      throw new NotFoundException(`API key with ID ${id} not found`);
    }

    if (
      apiKey.userId !== user.id &&
      user.role !== 'ADMIN' &&
      user.role !== 'SUPER_ADMIN'
    ) {
      throw new ForbiddenException('You can only access your own API keys');
    }

    return apiKey;
  }

  async create(
    createApiKeyDto: CreateApiKeyDto,
    user: User
  ): Promise<ApiKeyResponse> {
    const key = this.generateApiKey();
    const prefix = this.generatePrefix();

    try {
      const apiKey = await this.prisma.apiKey.create({
        data: {
          userId: user.id,
          name: createApiKeyDto.name,
          key: `${prefix}_${key}`,
          prefix,
        },
        select: {
          id: true,
          userId: true,
          name: true,
          key: true,
          prefix: true,
          lastUsed: true,
          isActive: true,
          createdAt: true,
          updatedAt: true,
        },
      });

      return apiKey;
    } catch (error) {
      throw new BadRequestException('Failed to create API key');
    }
  }

  async update(
    id: string,
    updateApiKeyDto: UpdateApiKeyDto,
    user: User
  ): Promise<ApiKeyResponse> {
    this.validateUuid(id);

    // First check if the API key exists and belongs to the user
    const existingApiKey = await this.prisma.apiKey.findUnique({
      where: { id },
    });

    if (!existingApiKey) {
      throw new NotFoundException(`API key with ID ${id} not found`);
    }

    if (
      existingApiKey.userId !== user.id &&
      user.role !== 'ADMIN' &&
      user.role !== 'SUPER_ADMIN'
    ) {
      throw new ForbiddenException('You can only update your own API keys');
    }

    try {
      const apiKey = await this.prisma.apiKey.update({
        where: { id },
        data: {
          ...(updateApiKeyDto.name !== undefined && {
            name: updateApiKeyDto.name,
          }),
          ...(updateApiKeyDto.isActive !== undefined && {
            isActive: updateApiKeyDto.isActive,
          }),
        },
        select: {
          id: true,
          userId: true,
          name: true,
          key: true,
          prefix: true,
          lastUsed: true,
          isActive: true,
          createdAt: true,
          updatedAt: true,
        },
      });

      return apiKey;
    } catch (error) {
      throw new BadRequestException('Failed to update API key');
    }
  }

  async remove(id: string, user: User): Promise<void> {
    this.validateUuid(id);

    // First check if the API key exists and belongs to the user
    const existingApiKey = await this.prisma.apiKey.findUnique({
      where: { id },
    });

    if (!existingApiKey) {
      throw new NotFoundException(`API key with ID ${id} not found`);
    }

    if (
      existingApiKey.userId !== user.id &&
      user.role !== 'ADMIN' &&
      user.role !== 'SUPER_ADMIN'
    ) {
      throw new ForbiddenException('You can only delete your own API keys');
    }

    try {
      await this.prisma.apiKey.delete({
        where: { id },
      });
    } catch (error) {
      throw new BadRequestException('Failed to delete API key');
    }
  }

  async validateApiKey(
    key: string
  ): Promise<{ apiKey: ApiKeyResponse; user: User } | null> {
    const apiKey = await this.prisma.apiKey.findUnique({
      where: { key },
      include: {
        user: true,
      },
    });

    if (!apiKey || !apiKey.isActive || !apiKey.user.isActive) {
      return null;
    }

    // Update last used timestamp
    await this.prisma.apiKey.update({
      where: { id: apiKey.id },
      data: { lastUsed: new Date() },
    });

    return {
      apiKey: {
        id: apiKey.id,
        userId: apiKey.userId,
        name: apiKey.name,
        key: apiKey.key,
        prefix: apiKey.prefix,
        lastUsed: apiKey.lastUsed,
        isActive: apiKey.isActive,
        createdAt: apiKey.createdAt,
        updatedAt: apiKey.updatedAt,
      },
      user: apiKey.user,
    };
  }
}
