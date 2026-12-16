import { eq } from "drizzle-orm";
import { Database } from "../../../../../../shared/infrastructure/database/pg-pool";
import { usersTable } from "../../../../../users/infrastructure/database/schema/users.schema";
import { CreateUserInput, UserAccount, UserAccountPort } from "../../../../application/ports/user-account.port";

export class DrizzelUserExternalAccountIdentity implements UserAccountPort {
  constructor(
    private readonly db: Database
  ){}
  async findById(id: string): Promise<UserAccount | null> {
    const [user] = await this.db.select().from(usersTable).where(eq(usersTable.id, id)).limit(1)

    if(!user){
      return null
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image
    }
  }

  async findByEmail(email: string): Promise<UserAccount | null> {
    const [user] = await this.db.select().from(usersTable).where(eq(usersTable.email, email)).limit(1)

    if(!user){
      return null
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image
    }
  }
  create(input: CreateUserInput): Promise<UserAccount> {
    throw new Error("Method not implemented.");
  }

}