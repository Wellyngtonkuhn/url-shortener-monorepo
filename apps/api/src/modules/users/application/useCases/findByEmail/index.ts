import { IUserRepository } from "../../ports/user.repository";


export class FindUserByEmailUseCase<TTransaction> {
  constructor(
    private readonly userRepository: IUserRepository<TTransaction>
  ) {}

  async execute(email: string) {
    return await this.userRepository.findByEmail(email);
  }
}