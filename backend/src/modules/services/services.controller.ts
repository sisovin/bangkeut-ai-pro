import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ServicesService, ServiceResponse } from './services.service';
import { JwtAuthGuard } from '../../common/modules/auth/jwt-auth.guard';

@Controller('services')
@UseGuards(JwtAuthGuard)
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Get()
  async findAll(): Promise<ServiceResponse[]> {
    return this.servicesService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<ServiceResponse> {
    return this.servicesService.findOne(id);
  }

  @Get('category/:category')
  async findByCategory(@Param('category') category: string) {
    return this.servicesService.findByCategory(category);
  }
}
