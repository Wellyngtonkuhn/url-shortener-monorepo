import { TransactionContext } from "../../../../shared/application/types/transaction-context";


export interface IUserAuth {
  id: string;
  name: string;
  email: string;
  image: string | null;
}

export interface ICreateUserAuthInput {
  name: string;
  email: string;
  image?: string | null;
}

export interface UserAuthAccountPort<TTransaction> {
  findById(id: string): Promise<IUserAuth | null>;

  findByEmail(email: string): Promise<IUserAuth | null>;

  create(input: ICreateUserAuthInput, transaction: TransactionContext<TTransaction>): Promise<IUserAuth>;
}