// backend/src/server.ts
import { app } from './app';
import { env } from './core/env';

app.listen(env.PORT, () => {
  console.log(`🚀 HTTP server running on port ${env.PORT}`);
});