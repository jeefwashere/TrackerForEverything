import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from '../../src/app.module.js';

describe('Health Check API Endpoint', () => {
    let app: INestApplication<App>;

    beforeEach(async () => {
        const moduleFixture: TestingModule = await Test.createTestingModule({
            imports: [AppModule],
        }).compile();

        app = moduleFixture.createNestApplication();
        await app.init();
    });
    it('GET /health should return a status message of ok and service message of API ok', async () => {
        return request(app.getHttpServer())
            .get('/health')
            .expect(200)
            .expect({ status: 'ok', service: 'API ok' })
            .expect('Content-Type', /json/)
    })
    afterEach(async () => {
        await app.close();
    });
}
);