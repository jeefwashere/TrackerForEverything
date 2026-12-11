import { Controller, Get, HttpCode } from '@nestjs/common';
import { AppService } from './app.service.js';
import type { HealthCheckInterface } from './health/interfaces/health-check.interface.js'

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('/health')
  @HttpCode(200)
  health(): HealthCheckInterface {
    return this.appService.healthCheck();
  }
}
