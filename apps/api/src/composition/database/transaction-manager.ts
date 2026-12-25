import { DrizzleTransactionManager } from "../../shared/infrastructure/database/drizzle-transaction-manager";
import { db } from "../../shared/infrastructure/database/pg-pool";

export const transactionManager = new DrizzleTransactionManager(db);