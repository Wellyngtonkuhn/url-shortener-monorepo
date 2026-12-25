import { db, DrizzleTransaction } from "../../shared/infrastructure/database/pg-pool";

import { DrizzelUserRepository } from "../../modules/users/infrastructure/database/repositories/drizzle-user.repository";


import { UsersFacadeImpl } from "../../modules/users/facades/users.facade.impl";
import { UsersFacade } from "../../modules/users/facades/users.facade";
import { CreateUserUseCase } from "../../modules/users/application/useCases/createUser";
import { FindUserByIdUseCase } from "../../modules/users/application/useCases/findById";
import { FindUserByEmailUseCase } from "../../modules/users/application/useCases/findByEmail";

export function createUsersComposition() {
  const userRepository = new DrizzelUserRepository(db);

  const createUserUseCase = new CreateUserUseCase<DrizzleTransaction>(userRepository);
  const findUserById = new FindUserByIdUseCase<DrizzleTransaction>(userRepository);
  const findUserByEmail = new FindUserByEmailUseCase<DrizzleTransaction>(userRepository);

  const facade: UsersFacade<DrizzleTransaction> = new UsersFacadeImpl(createUserUseCase, findUserById, findUserByEmail);

  return { facade };
}