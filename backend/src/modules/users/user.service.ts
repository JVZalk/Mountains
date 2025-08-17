// backend/src/modules/users/user.service.ts
import { Prisma, User } from '@prisma/client';
import { hash } from 'bcryptjs';
import { prisma } from '../../core/prisma/client';

export class UserAlreadyExistsError extends Error {
  constructor() {
    super('E-mail already exists.');
  }
}

export class UserService {
  async findByEmail(email: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: { email },
    });
    return user;
  }

  async create(data: Prisma.UserCreateInput): Promise<User> {
    const userWithSameEmail = await this.findByEmail(data.email);

    if (userWithSameEmail) {
      throw new UserAlreadyExistsError();
    }

    const passwordHash = await hash(data.password, 6);

    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: passwordHash,
      },
    });

    return user;
  }
}