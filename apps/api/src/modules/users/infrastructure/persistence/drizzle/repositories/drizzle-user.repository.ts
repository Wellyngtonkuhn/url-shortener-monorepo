import { eq } from "drizzle-orm"
import { ICreateUserInput, IUser, IUserRepository } from "../../../../application/ports/user.repository"
import { Database, DrizzleTransaction } from "../../../../../../shared/infrastructure/database/pg-pool"
import { usersTable } from "../schema/users.schema"
import { TransactionContext } from "../../../../../../shared/application/types/transaction-context"


export class DrizzelUserRepository implements IUserRepository<DrizzleTransaction> {
  constructor(
    private readonly db: Database
  ){}

  async findById(id: string): Promise<IUser | null> {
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

  async findByEmail(email: string): Promise<IUser | null> {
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

  async create(input: ICreateUserInput, context: TransactionContext<DrizzleTransaction>): Promise<IUser> {
    const [ user ] = await context.value.insert(usersTable).values({
      email: input.email,
      name: input.name,
      image: input.image ?? null,
    }).returning()

    return user
  }
}