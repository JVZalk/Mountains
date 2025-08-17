// backend/src/modules/users/user.service.spec.ts
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { UserService, UserAlreadyExistsError } from './user.service';
import { prisma } from '../../core/prisma/client'; // We need to mock prisma directly

// Mock the entire prisma client
vi.mock('../../core/prisma/client');

describe('User Service', () => {
  let userService: UserService;

  beforeEach(() => {
    userService = new UserService();
    vi.clearAllMocks(); // Reset mocks before each test
  });

  it('should be able to create a new user', async () => {
    // Arrange: Setup the mocks
    vi.mocked(prisma.user.findUnique).mockResolvedValue(null);
    vi.mocked(prisma.user.create).mockResolvedValue({
      id: 'user-1',
      name: 'John Doe',
      email: 'john.doe@example.com',
      password: 'hashed_password',
      createdAt: new Date(),
    });

    // Act: Call the method being tested
    const user = await userService.create({
      name: 'John Doe',
      email: 'john.doe@example.com',
      password: 'password123',
    });

    // Assert: Check the result
    expect(user.id).toEqual(expect.any(String));
    expect(prisma.user.create).toHaveBeenCalled();
  });

  it('should not be able to create a user with an existing email', async () => {
    // Arrange: Mock findUnique to simulate a user already existing
    vi.mocked(prisma.user.findUnique).mockResolvedValue({
      id: 'user-1',
      name: 'Jane Doe',
      email: 'jane.doe@example.com',
      password: 'hashed_password',
      createdAt: new Date(),
    });

    // Act & Assert: Expect the create method to reject with the specific error
    await expect(
      userService.create({
        name: 'John Doe',
        email: 'jane.doe@example.com',
        password: 'password123',
      })
    ).rejects.toBeInstanceOf(UserAlreadyExistsError);
  });
});