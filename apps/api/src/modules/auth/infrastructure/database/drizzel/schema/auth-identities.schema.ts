import { pgEnum, pgTable, timestamp, uuid, varchar, unique } from "drizzle-orm/pg-core"
import { usersTable } from "../../../../../../shared/infrastructure/database/schema"

export const providerEnum = pgEnum("providers", ["GOOGLE", "GITHUB"])

export const authIdentitiesTable = pgTable('auth_identities', {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  provider: providerEnum().notNull(),
  providerAccountId: varchar("provider_account_id", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
},
(table) => [
    unique("auth_identities_provider_account_unique").on(
      table.provider,
      table.providerAccountId,
    ),

    unique("auth_identities_user_provider_unique").on(
      table.userId,
      table.provider,
    ),
])