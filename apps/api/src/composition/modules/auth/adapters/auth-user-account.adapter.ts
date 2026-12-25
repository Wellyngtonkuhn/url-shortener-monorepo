import type { UserAuthAccountPort } from "../../../../modules/auth/application/ports/user-auth.port";
import type { UsersFacade } from "../../../../modules/users/facades/users.facade";
import type{ DrizzleTransaction } from "../../../../shared/infrastructure/database/pg-pool";


export class AuthUserAccountAdapter implements UserAuthAccountPort<DrizzleTransaction> {
  constructor(
    private readonly users: UsersFacade<DrizzleTransaction>
  ) {}

  findById(id: string) {
    return this.users.findById(id);
  }

  findByEmail(email: string) {
    return this.users.findByEmail(email);
  }

  create(input: { name: string; email: string; image?: string | null }, context: Parameters<UsersFacade<DrizzleTransaction>["create"]>[1]) {
    return this.users.create(input, context);
  }
}