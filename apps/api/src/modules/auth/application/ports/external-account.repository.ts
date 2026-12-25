import { TransactionContext } from "../../../../shared/application/types/transaction-context";

export type AuthProvider = "google" | "github";

export interface ExternalIdentity {
  id: string;
  userId: string;
  provider: AuthProvider;
  providerAccountId: string;
  email: string;
}

export interface FindExternalIdentityInput {
  provider: AuthProvider;
  providerAccountId: string;
}

export interface RegisterExternalIdentityInput {
  email: string;
  userId: string;
  provider: AuthProvider;
  providerAccountId: string;
}

export interface ExternalAccountRepository<TTransaction> {
  findIdentity(input: FindExternalIdentityInput): Promise<ExternalIdentity | null>;

  registerIdentity(input: RegisterExternalIdentityInput, transaction: TransactionContext<TTransaction>): Promise<ExternalIdentity>;
}

