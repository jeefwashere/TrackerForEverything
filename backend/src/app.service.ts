import { Injectable } from '@nestjs/common';
import type { HealthCheckInterface } from './interfaces/health-check.interface.js'

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  healthCheck(): HealthCheckInterface {
    return { status: 'ok', service: 'API ok' };
  }
}