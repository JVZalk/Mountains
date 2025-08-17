// backend/src/modules/auth/auth.controller.ts
import { Request, Response } from 'express';
import { AuthService, InvalidCredentialsError } from './auth.service';

export class AuthController {
  async login(request: Request, response: Response): Promise<Response> {
    const { email, password } = request.body;
    const authService = new AuthService();

    try {
      const { token } = await authService.authenticate({ email, password });
      return response.status(200).json({ token });
    } catch (err) {
      if (err instanceof InvalidCredentialsError) {
        return response.status(400).json({ message: err.message });
      }
      return response.status(500).json({ message: 'Internal Server Error' });
    }
  }
}