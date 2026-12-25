import { TransactionManagerPort } from "../../../../shared/application/ports/transaction-manager.port";
import { IUser } from "../../../users/application/ports/user.repository";
import { ExternalAccountAlreadyExistsError } from "../../domain/errors/external-account-already-exists.error";
import { UserNotFoundError } from "../../domain/errors/user-not-found.error";
import { AuthProvider, ExternalAccountRepository } from "../ports/external-account.repository";
import { UserAuthAccountPort } from "../ports/user-auth.port";

interface ResolveExternalIdentityInput {
  provider: AuthProvider;
  providerAccountId: string;
  email: string;
  name: string;
  image?: string;
}

interface ResolveExternalIdentityOutput {
  user: IUser;
  isNewUser: boolean;
}

export class ResolveExternalIdentityUseCase<TTransaction> {
  constructor(
    private readonly transactionManager: TransactionManagerPort<TTransaction>,
    private readonly userAuth: UserAuthAccountPort<TTransaction>,
    private readonly externalAccountRepository: ExternalAccountRepository<TTransaction>,
  ){}

  async execute({ provider, providerAccountId, name, email, image }: ResolveExternalIdentityInput): Promise<ResolveExternalIdentityOutput>{
    const identity = await this.externalAccountRepository.findIdentity({ provider, providerAccountId })

    if(identity){
      const user = await this.userAuth.findById(identity.userId)

      if (!user) {
        throw new UserNotFoundError();
      }

      return {
        user,
        isNewUser: false,
      };
    }

    const existingUser = await this.userAuth.findByEmail(email);

    if (existingUser) {
      throw new ExternalAccountAlreadyExistsError();
    }

    return await this.transactionManager.execute(async (context)=> {
      const user = await this.userAuth.create({ name, image, email }, context)

      await this.externalAccountRepository.registerIdentity({ userId: user.id, email, provider, providerAccountId }, context)

      return {
        user,
        isNewUser: true
      }
    })
  }
}