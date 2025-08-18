// backend/src/app.ts
import express from 'express';
import { usersRoutes } from './modules/users/user.routes';
import { authRoutes } from './modules/auth/auth.routes';
import { mountainsRoutes } from './modules/mountains/mountain.routes';

const app = express();

// CORS middleware - permitir requests do frontend
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  
  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

app.use(express.json());

app.use('/api/users', usersRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/mountains', mountainsRoutes);

export { app };