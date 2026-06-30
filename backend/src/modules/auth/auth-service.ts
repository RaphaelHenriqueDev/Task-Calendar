import type { FastifyInstance } from "fastify";
import { AppError } from "../../shared/errors/app-error";
import { comparePassword } from "../../shared/utils/password";
import { signJwt } from "../../shared/utils/jwt";
import { UserRepository } from "../users/user-repository";
import { UserService, type PublicUser } from "../users/user-service";

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthResult {
  user: PublicUser;
  token: string;
}

export class AuthService {
  constructor(
    private readonly userRepository = new UserRepository(),
    private readonly userService = new UserService(userRepository)
  ) {}

  async register(fastify: FastifyInstance, input: RegisterInput): Promise<AuthResult> {
    const user = await this.userService.create(input);
    const token = signJwt(fastify, { userId: user.id });
    return { user, token };
  }

  async login(fastify: FastifyInstance, input: LoginInput): Promise<AuthResult> {
    const user = await this.userRepository.findByEmail(input.email);

    if (!user) {
      throw new AppError("INVALID_CREDENTIALS", "Email ou senha invalidos", 401);
    }

    const passwordMatches = await comparePassword(input.password, user.passwordHash);

    if (!passwordMatches) {
      throw new AppError("INVALID_CREDENTIALS", "Email ou senha invalidos", 401);
    }

    const publicUser = this.userService.toPublicUser(user);
    const token = signJwt(fastify, { userId: publicUser.id });

    return { user: publicUser, token };
  }

  async me(userId: string): Promise<PublicUser> {
    return this.userService.findByIdOrFail(userId);
  }
}
