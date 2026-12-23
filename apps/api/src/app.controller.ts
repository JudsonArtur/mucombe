import { Controller, Get } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service.js';

@Controller()
export class AppController {

  constructor(private readonly prisma: PrismaService) {}

  @Get('health')
  getHealth() {
    return {
      application: 'Mucome API',
      status: 'online',
      version: '1.0.0',
    };
  }

     
   @Get('health/db')
  async checkDatabase() {
    await this.prisma.$queryRaw`SELECT 1`;

    return {
      database: 'PostgreSQL',
      status: 'connected',
    };
  }
}
