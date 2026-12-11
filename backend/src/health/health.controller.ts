import { Controller, Get, HttpCode } from '@nestjs/common';
import { HealthService } from './health.service.js';
import type { HealthCheckInterface } from './interfaces/health-check.interface.js'

@Controller()
export class HealthController {
    constructor(private readonly healthService: HealthService) { }

    @Get('/health')
    @HttpCode(200)
    health(): HealthCheckInterface {
        return this.healthService.healthCheck();
    }
}