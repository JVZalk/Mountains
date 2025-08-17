// backend/src/modules/auth/auth.service.ts
import { compare } from 'bcryptjs';
import { sign } from 'jsonwebtoken';
import { UserService } from '../users/user.service';
import { env } from '../../core/env';

export class InvalidCredentialsError extends Error {
  constructor() {
    super('Invalid credentials.');
  }
}

interface UserCredentials {
  email: string;
  password: string;
}

export class AuthService {
  async authenticate({ email, password }: UserCredentials) {
    const userService = new UserService();
    const user = await userService.findByEmail(email);

    if (!user) {
      throw new InvalidCredentialsError();
    }

    const doesPasswordMatch = await compare(password, user.password);

    if (!doesPasswordMatch) {
      throw new InvalidCredentialsError();
    }

    const token = sign({}, env.JWT_SECRET, {
      subject: user.id,
      expiresIn: '1d',
    });

    return { token };
  }
}