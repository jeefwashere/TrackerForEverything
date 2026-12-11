import { describe, expect, it, beforeEach } from 'vitest'
import { HealthService } from '../../src/health/health.service.js';

describe('HealthService', () => {
    let service: HealthService;

    beforeEach(() => {
        service = new HealthService();
    })

    describe('Health service tests', () => {
        it('Should return the expected health response', () => {

            // Expected val
            const expected = {
                status: 'ok',
                service: 'API ok'
            };

            // Service response
            const res = service.healthCheck();

            // assertion
            expect(res).toEqual(expected);
        })
    })
})