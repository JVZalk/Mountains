// backend/src/app.ts
import express from 'express';
import { usersRoutes } from './modules/users/user.routes';
import { authRoutes } from './modules/auth/auth.routes';
import { mountainsRoutes } from './modules/mountains/mountain.routes';

const app = express();
app.use(express.json());

app.use('/api/users', usersRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/mountains', mountainsRoutes);

export { app };