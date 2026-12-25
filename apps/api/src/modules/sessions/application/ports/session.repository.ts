export interface Session {
  id: string;
  userId: string;
  tokenHash: string;
  expiresAt: Date;
  lastUsedAt: Date;
  createdAt: Date;
}

export interface CreateSessionInput {
  userId: string;
  tokenHash: string;
  expiresAt: Date;
}

export interface SessionRepository {
  create(input: CreateSessionInput): Promise<Session>;

  revoke(tokenHash: string): Promise<void>;

  findByTokenHash(tokenHash: string): Promise<Session | null>;

  renew(tokenHash: string): Promise<void>;
}