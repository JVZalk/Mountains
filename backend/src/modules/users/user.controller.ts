// backend/src/modules/users/user.controller.ts
import { Request, Response } from 'express';
import { UserService, UserAlreadyExistsError } from './user.service';

export class UserController {
  async create(request: Request, response: Response): Promise<Response> {
    const { name, email, password } = request.body;
    const userService = new UserService();

    try {
      const { password: _, ...user } = await userService.create({
        name,
        email,
        password,
      });
      return response.status(201).json(user);
    } catch (err) {
      if (err instanceof UserAlreadyExistsError) {
        return response.status(409).json({ message: err.message });
      }
      return response.status(500).json({ message: 'Internal Server Error' });
    }
  }
}