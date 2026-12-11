import { describe, expect, it, beforeEach } from 'vitest'
import { AppService } from '../../src/app.service.js'

describe('AppService', () => {
    let service: AppService;

    beforeEach(() => {
        service = new AppService();
    })

    describe('Health tests', () => {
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