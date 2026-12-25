import { IUserRepository } from "../../ports/user.repository";

export class FindUserByIdUseCase<TTransaction> {
  constructor(
    private readonly userRepository: IUserRepository<TTransaction>
  ) {}

  async execute(id: string) {
    return await this.userRepository.findById(id);
  }
}