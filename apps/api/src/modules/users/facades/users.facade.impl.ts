
import { TransactionContext } from "../../../shared/application/types/transaction-context";
import { ICreateUserInput, IUser } from "../application/ports/user.repository";
import { CreateUserUseCase } from "../application/useCases/createUser";
import { FindUserByEmailUseCase } from "../application/useCases/findByEmail";
import { FindUserByIdUseCase } from "../application/useCases/findById";
import { UsersFacade } from "./users.facade";

export class UsersFacadeImpl<TTransaction> implements UsersFacade<TTransaction> {
  constructor(
    private readonly createUser: CreateUserUseCase<TTransaction>,
    private readonly findUserById: FindUserByIdUseCase<TTransaction>,
    private readonly findUserByEmail: FindUserByEmailUseCase<TTransaction>
  ){}

  create(input: ICreateUserInput, context: TransactionContext<TTransaction>): Promise<IUser> {
    return this.createUser.execute({ ...input, context });
  }

  findById(id: string): Promise<IUser | null> {
    return this.findUserById.execute(id);
  }

  findByEmail(email: string): Promise<IUser | null> {
    return this.findUserByEmail.execute(email);
  }
}