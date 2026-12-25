import { TransactionContext } from "../../../shared/application/types/transaction-context";
import { ICreateUserInput, IUser } from "../application/ports/user.repository";

export interface UsersFacade<TTransaction> {
  findById(id: string): Promise<IUser | null>;

  findByEmail(email: string): Promise<IUser | null>;

  create(input: ICreateUserInput, context: TransactionContext<TTransaction>): Promise<IUser>;
}