import { TransactionManagerPort } from "../../application/ports/transaction-manager.port";
import { TransactionContext } from "../../application/types/transaction-context";
import { Database, DrizzleTransaction } from "./pg-pool";

export class DrizzleTransactionManager implements TransactionManagerPort<DrizzleTransaction> {
  constructor(
    private readonly db: Database
  ){}
  async execute<T>(callback: (context: TransactionContext<DrizzleTransaction>) => Promise<T>): Promise<T> {
    return await this.db.transaction(async (tx) => {
      return callback({ value: tx })
    })
  }
}