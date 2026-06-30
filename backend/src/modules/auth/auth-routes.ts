import type { FastifyInstance } from "fastify";
import { authMiddleware } from "../../shared/middlewares/auth-middleware";
import { AuthController } from "./auth-controller";
import { loginSchema, registerSchema } from "./auth-schemas";

export async function authRoutes(fastify: FastifyInstance): Promise<void> {
  const controller = new AuthController();

  fastify.post("/register", { schema: registerSchema }, controller.register);
  fastify.post("/login", { schema: loginSchema }, controller.login);
  fastify.get("/me", { preHandler: authMiddleware }, controller.me);
}
