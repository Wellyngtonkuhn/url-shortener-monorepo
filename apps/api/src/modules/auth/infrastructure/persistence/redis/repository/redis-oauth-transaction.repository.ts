import { OAuthTransaction, OAuthTransactionRepository } from "../../../../application/ports/oauth-transaction.repository";
import { Redis } from "@upstash/redis";

const KEY_PREFIX = "oauth:transaction:";

const CONSUME_SCRIPT = `
  local raw = redis.call("GET", KEYS[1])

  if not raw then
    return nil
  end

  local transaction = cjson.decode(raw)

  if transaction.browserTokenHash ~= ARGV[1] then
    return nil
  end

  redis.call("DEL", KEYS[1])

  return raw
`;

export class RedisOAuthTransactionRepository implements OAuthTransactionRepository {
  constructor(
    private readonly redis: Redis
  ){}
  async save(stateHash: string, transaction: OAuthTransaction, ttl: number): Promise<void> {
     if (ttl <= 0) {
      throw new Error("OAuth transaction TTL must be positive");
    }

    const key = `${KEY_PREFIX}${stateHash}`;

     const result = await this.redis.set(key, transaction, {
      ex: ttl,
      nx: true,
    });

    if (result !== "OK") {
      throw new Error("Could not save OAuth transaction");
    }
  }

  async consume(stateHash: string, browserTokenHash: string): Promise<OAuthTransaction | null> {
    const key = `${KEY_PREFIX}${stateHash}`;

    const result = await this.redis.eval(CONSUME_SCRIPT, [key], [browserTokenHash]);

    if (!result) {
      return null;
    }

    if (typeof result === "string") {
      return JSON.parse(result) as OAuthTransaction;
    }

    if (typeof result === "object") {
      return result as OAuthTransaction;
    }

    return null;
  }  
}