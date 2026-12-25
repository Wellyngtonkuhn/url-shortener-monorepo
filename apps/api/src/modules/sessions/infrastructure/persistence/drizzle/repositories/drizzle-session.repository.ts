import { Database } from "../../../../../../shared/infrastructure/database/pg-pool";
import { CreateSessionInput, Session, SessionRepository } from "../../../../application/ports/session.repository";



export class DrizzelAuthSession implements SessionRepository {
  constructor(
    private readonly db: Database
  ){}
  async create(input: CreateSessionInput): Promise<Session> {
    // return await this.db.insert(sessionsTable).values({
    //   userId: input.userId,
    //   tokenHash: input.tokenHash,
    //   expiresAt: input.expiresAt
    // }).returning()
    throw new Error("Method not implemented.");

  }

  revoke(tokenHash: string): Promise<void> {
    throw new Error("Method not implemented.");
  }
  findByTokenHash(tokenHash: string): Promise<Session | null> {
    throw new Error("Method not implemented.");
  }
  renew(tokenHash: string): Promise<void> {
    throw new Error("Method not implemented.");
  }
  
}