import type { FastifyInstance } from "fastify";

export interface JwtPayload {
  userId: string;
}

export function signJwt(fastify: FastifyInstance, payload: JwtPayload): string {
  return fastify.jwt.sign(payload);
}
