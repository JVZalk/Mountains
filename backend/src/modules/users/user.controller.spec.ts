import { afterAll, describe, expect, it } from 'vitest';
import request from 'supertest';
import { app } from '../../app';
import { prisma } from '../../core/prisma/client';

describe('Create User Controller (e2e)', () => {
  // Clean up database connections after tests
  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('should be able to create a new user', async () => {
    const response = await request(app)
      .post('/api/users')
      .send({
        name: 'John Doe E2E',
        email: 'john.doe.e2e@example.com',
        password: 'password123',
      });

    expect(response.statusCode).toEqual(201);

    const userInDatabase = await prisma.user.findUnique({
      where: {
        email: 'john.doe.e2e@example.com',
      },
    });

    expect(userInDatabase).not.toBeNull();
    expect(userInDatabase?.name).toBe('John Doe E2E');
  });
});