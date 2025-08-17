// backend/src/modules/users/user.routes.ts
import { Router } from 'express';
import { UserController } from './user.controller';

const usersRoutes = Router();
const userController = new UserController();

usersRoutes.post('/', userController.create);

export { usersRoutes };