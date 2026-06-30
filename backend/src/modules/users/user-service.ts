import { AppError } from "../../shared/errors/app-error";
import { hashPassword } from "../../shared/utils/password";
import { UserRepository } from "./user-repository";

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface CreateUserInput {
  name: string;
  email: string;
  password: string;
}

export class UserService {
  constructor(private readonly userRepository = new UserRepository()) {}

  async create(input: CreateUserInput): Promise<PublicUser> {
    const existingUser = await this.userRepository.findByEmail(input.email);

    if (existingUser) {
      throw new AppError("EMAIL_ALREADY_EXISTS", "Email ja cadastrado", 409);
    }

    const passwordHash = await hashPassword(input.password);
    const user = await this.userRepository.create({
      id: crypto.randomUUID(),
      name: input.name,
      email: input.email,
      passwordHash
    });

    return this.toPublicUser(user);
  }

  async findByIdOrFail(id: string): Promise<PublicUser> {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new AppError("UNAUTHORIZED", "Usuario nao autenticado", 401);
    }

    return this.toPublicUser(user);
  }

  toPublicUser(user: { id: string; name: string; email: string; createdAt: Date }): PublicUser {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt.toISOString()
    };
  }
}
