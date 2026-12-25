import { IUserRepository } from "../../ports/user.repository";
import { CreateUserInput } from "./create-user.input";

export class CreateUserUseCase<TTransaction> {
  constructor(
    private readonly userRepository: IUserRepository<TTransaction>
  ){}

  async execute(input: CreateUserInput<TTransaction>){
    const { context, ...userInput } = input;
    return await this.userRepository.create(userInput, context);
  }
}