import { describe, expect, it, beforeEach, vi } from 'vitest'
import { HealthService } from '../../src/health/health.service.js'
import { Test, TestingModule } from '@nestjs/testing';
import { HealthController } from '../../src/health/health.controller.js';

describe('Health controller tests', () => {
    let controller: HealthController;
    const mockService = { healthCheck: vi.fn() };

    beforeEach(async () => {
        vi.resetAllMocks();
        const module: TestingModule = await Test.createTestingModule({
            controllers: [HealthController],
            providers: [
                {
                    provide: HealthService,
                    useValue: mockService
                }
            ]
        }).compile()
        controller = module.get<HealthController>(HealthController);
    });

    describe('Health controller tests', () => {
        it('Calls the service once', () => {
            const expected = {
                status: 'ok',
                service: 'ok'
            };

            mockService.healthCheck.mockReturnValue(expected);

            const res = controller.health();

            expect(res).toEqual(expected);
            expect(mockService.healthCheck).toHaveBeenCalledTimes(1);
        });
    });
});