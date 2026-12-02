// src/shared/container/singletons.ts
import { pgPool, db } from '../database/pg-pool';
// import { redisClient } from '../infrastructure/redis-client';
import { env } from '../config/env';

export const singletons = {
  env,
  pgPool,
  db
  // redisClient,
} as const;

export type AppSingletons = typeof singletons;