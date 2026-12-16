export interface UserAccount {
  id: string;
  name: string;
  email: string;
  image: string | null;
}

export interface CreateUserInput {
  name: string;
  email: string;
  image?: string | null;
}

export interface UserAccountPort {
  findById(id: string): Promise<UserAccount | null>;
  
  findByEmail(email: string): Promise<UserAccount | null>;

  create(input: CreateUserInput): Promise<UserAccount>;
}