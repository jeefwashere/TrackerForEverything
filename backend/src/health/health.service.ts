import { Injectable } from '@nestjs/common';
import type { HealthCheckInterface } from './interfaces/health-check.interface.js'

@Injectable()
export class HealthService {
    healthCheck(): HealthCheckInterface {
        return { status: 'ok', service: 'API ok' };
    }
}