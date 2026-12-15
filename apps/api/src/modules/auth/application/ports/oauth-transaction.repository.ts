export interface OAuthTransaction {
  provider: "google";
  nonce: string;
  codeVerifier: string;
  browserTokenHash: string;
}

export interface OAuthTransactionRepository {
  save(stateHash: string, transaction: OAuthTransaction, ttl: number): Promise<void>;

  consume(stateHash: string, browserTokenHash: string): Promise<OAuthTransaction | null>;
}