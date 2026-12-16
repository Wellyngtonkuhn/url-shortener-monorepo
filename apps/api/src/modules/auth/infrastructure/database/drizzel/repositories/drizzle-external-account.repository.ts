import { and, eq } from "drizzle-orm";
import { Database } from "../../../../../../shared/infrastructure/database/pg-pool";
import { usersTable } from "../../../../../users/infrastructure/database/schema/users.schema";
import { ExternalAccountRepository, ExternalIdentity, FindExternalIdentityInput, RegisterExternalAccountInput } from "../../../../application/ports/external-account.repository";
import { authIdentitiesTable } from "../schema/auth-identities.schema";
import { UserAccount } from "../../../../application/ports/user-account.port";

const providerToDatabase = {
  google: "GOOGLE",
  github: "GITHUB",
} as const;

export class DrizzleExternalAccountRepository implements ExternalAccountRepository {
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

  async register(input: RegisterExternalAccountInput): Promise<UserAccount> {
    return await this.db.transaction(async (tx) => {
      const [user] = await tx
        .insert(usersTable)
        .values({
          name: input.name,
          email: input.email,
          image: input.image ?? null,
        })
        .returning();

      await tx.insert(authIdentitiesTable).values({
        userId: user.id,
        provider: providerToDatabase[input.provider],
        providerAccountId: input.providerAccountId,
        email: input.email,
      });

      return {
        id: user.id,
        name: user.name,
        email: user.email,
        image: user.image,
      };
    });
  }
}