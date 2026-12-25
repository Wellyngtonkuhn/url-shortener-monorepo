import { createUsersComposition } from "./modules/users.composition";
import { createAuthComposition } from "./modules/auth.composition";
import { DrizzleTransactionManager } from "../shared/infrastructure/database/drizzle-transaction-manager";
import { db } from "../shared/infrastructure/database/pg-pool";
import { AuthUserAccountAdapter } from "../modules/auth/infrastructure/adapters/auth-user-account.adapter";

export function createAppComposition() {
  const transactionManager = new DrizzleTransactionManager(db);
  
  const users = createUsersComposition();
  const userAuth = new AuthUserAccountAdapter(users.facade);
  const auth = createAuthComposition({
    userAuth,
    transactionManager,
  });

  return {
    users,
    auth,
  };
}