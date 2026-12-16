import { UserAccount } from "./user-account.port";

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

export interface RegisterExternalAccountInput {
  name: string;
  email: string;
  image?: string | null;
  provider: AuthProvider;
  providerAccountId: string;
}

export interface ExternalAccountRepository {
  findIdentity(input: FindExternalIdentityInput): Promise<ExternalIdentity | null>;

  register(input: RegisterExternalAccountInput): Promise<UserAccount>;
}
