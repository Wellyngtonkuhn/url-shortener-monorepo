import { TransactionContext } from "../../../../shared/application/types/transaction-context";

export interface IUser {
  id: string;
  name: string;
  email: string;
  image: string | null;
}

export interface ICreateUserInput {
  name: string;
  email: string;
  image?: string | null;
}

export interface IUserRepository<TTransaction> {
  findById(id: string): Promise<IUser | null>;
  
  findByEmail(email: string): Promise<IUser | null>;

  create(input: ICreateUserInput, context: TransactionContext<TTransaction>): Promise<IUser>;
}