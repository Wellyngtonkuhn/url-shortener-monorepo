import { TransactionContext } from "../../../../../shared/application/types/transaction-context";
import { ICreateUserInput } from "../../ports/user.repository";

export interface CreateUserInput<TTransaction> extends ICreateUserInput {
  context: TransactionContext<TTransaction>;
}