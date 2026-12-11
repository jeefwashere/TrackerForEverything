import { describe, expect, it, beforeEach, vi } from 'vitest'
import { AppService } from '../../src/app.service.js'
import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from '../../src/app.controller.js';

describe('Controller tests', () => {
    let controller: AppController;
    const mockService = { healthCheck: vi.fn() };

    beforeEach(async () => {
        vi.resetAllMocks();
        const module: TestingModule = await Test.createTestingModule({
            controllers: [AppController],
            providers: [
                {
                    provide: AppService,
                    useValue: mockService
                }
            ]
        }).compile()
        controller = module.get<AppController>(AppController);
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