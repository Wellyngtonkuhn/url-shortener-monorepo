import { and, eq } from "drizzle-orm";
import { Database, DrizzleTransaction } from "../../../../../../shared/infrastructure/database/pg-pool";
import { ExternalAccountRepository, ExternalIdentity, FindExternalIdentityInput, RegisterExternalIdentityInput } from "../../../../application/ports/external-account.repository";
import { authIdentitiesTable } from "../schema/auth-identities.schema";
import { TransactionContext } from "../../../../../../shared/application/types/transaction-context";

const providerToDatabase = {
  google: "GOOGLE",
  github: "GITHUB",
} as const;

const databaseToProvider = {
  GOOGLE: "google",
  GITHUB: "github",
} as const;

export class DrizzleExternalAccountRepository implements ExternalAccountRepository<DrizzleTransaction> {
  constructor(
    private readonly db: Database
  ) {}

  async findIdentity(input: FindExternalIdentityInput): Promise<ExternalIdentity | null> {
    const [identity] = await this.db.select().from(authIdentitiesTable).where(
      and(
        eq(authIdentitiesTable.provider, providerToDatabase[input.provider]),
        eq(authIdentitiesTable.providerAccountId, input.providerAccountId)
      )
    ).limit(1)

    if (!identity) {
      return null
    }

    return {
      id: identity.id,
      userId: identity.userId,
      provider: input.provider,
      providerAccountId: identity.providerAccountId,
      email: identity.email,
    };
  }

  async registerIdentity(input: RegisterExternalIdentityInput, context: TransactionContext<DrizzleTransaction>): Promise<ExternalIdentity> {
    const [ identity ] = await context.value.insert(authIdentitiesTable).values({
      userId: input.userId,
      provider: providerToDatabase[input.provider],
      providerAccountId: input.providerAccountId,
      email: input.email,
    }).returning()

    return {
      id: identity.id,
      userId: identity.userId,
      provider: databaseToProvider[identity.provider],
      providerAccountId: identity.providerAccountId,
      email: identity.email,
    };
  }
}