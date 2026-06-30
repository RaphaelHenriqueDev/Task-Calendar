import type { FastifyReply, FastifyRequest } from "fastify";
import type { JwtPayload } from "../../shared/utils/jwt";
import { AuthService, type LoginInput, type RegisterInput } from "./auth-service";

type AuthenticatedRequest = FastifyRequest & { user: JwtPayload };

export class AuthController {
  constructor(private readonly authService = new AuthService()) {}

  register = async (request: FastifyRequest<{ Body: RegisterInput }>, reply: FastifyReply) => {
    const result = await this.authService.register(request.server, request.body);
    return reply.status(201).send({ success: true, data: result });
  };

  login = async (request: FastifyRequest<{ Body: LoginInput }>, reply: FastifyReply) => {
    const result = await this.authService.login(request.server, request.body);
    return reply.send({ success: true, data: result });
  };

  me = async (request: FastifyRequest, reply: FastifyReply) => {
    const { userId } = (request as AuthenticatedRequest).user;
    const user = await this.authService.me(userId);
    return reply.send({ success: true, data: { user } });
  };
}
