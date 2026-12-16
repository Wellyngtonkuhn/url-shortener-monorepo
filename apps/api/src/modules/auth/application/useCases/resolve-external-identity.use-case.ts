import { normalizeEmail } from "../../../users/domain/normalize-email";
import { ExternalAccountAlreadyExistsError } from "../../domain/errors/external-account-already-exists.error";
import { UserNotFoundError } from "../../domain/errors/user-not-found.error";
import { AuthProvider, ExternalAccountRepository } from "../ports/external-account.repository";
import { UserAccount, UserAccountPort } from "../ports/user-account.port";

interface ResolveExternalIdentityInput {
  provider: AuthProvider;
  providerAccountId: string;
  email: string;
  name: string;
  image?: string;
}

interface ResolveExternalIdentityOutput {
  user: UserAccount;
  isNewUser: boolean;
}

export class ResolveExternalIdentityUseCase {
  constructor(
    private readonly userAccount: UserAccountPort,
    private readonly externalAccountRepository: ExternalAccountRepository,
  ){}

  async execute({ provider, providerAccountId, name, email, image }: ResolveExternalIdentityInput): Promise<ResolveExternalIdentityOutput>{
    const identity = await this.externalAccountRepository.findIdentity({ provider, providerAccountId })

    if(identity){
      const user = await this.userAccount.findById(identity.userId)

      if (!user) {
        throw new UserNotFoundError();
      }

      return {
        user,
        isNewUser: false,
      };
    }

    const userEmailNormalized = normalizeEmail(email);

    const existingUser = await this.userAccount.findByEmail(userEmailNormalized);

    if (existingUser) {
      throw new ExternalAccountAlreadyExistsError();
    }

    const user = await this.externalAccountRepository.register({
      name,
      email,
      image,
      provider,
      providerAccountId,
    });

    return {
      user,
      isNewUser: true,
    };
  }
}