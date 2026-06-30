import type { FastifyReply, FastifyRequest } from "fastify";
import { AppError } from "../errors/app-error";

export async function authMiddleware(request: FastifyRequest, _reply: FastifyReply): Promise<void> {
  try {
    await request.jwtVerify();
  } catch {
    throw new AppError("UNAUTHORIZED", "Token ausente ou invalido", 401);
  }
}
