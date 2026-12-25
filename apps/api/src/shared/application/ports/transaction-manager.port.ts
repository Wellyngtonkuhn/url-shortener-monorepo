import { TransactionContext } from "../types/transaction-context";

export interface TransactionManagerPort<TTransaction> {
  execute<TOutput>(callback: (context: TransactionContext<TTransaction>) => Promise<TOutput>): Promise<TOutput>;
}