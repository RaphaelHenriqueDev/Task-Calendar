import path from "node:path";
import cors from "@fastify/cors";
import jwt from "@fastify/jwt";
import fastifyStatic from "@fastify/static";
import Fastify, { type FastifyInstance } from "fastify";
import { authRoutes } from "./modules/auth/auth-routes";
import { taskRoutes } from "./modules/tasks/task-routes";
import { connectDatabase } from "./shared/database/sequelize";
import { errorHandler } from "./shared/errors/error-handler";

const frontendRoot = path.resolve(__dirname, "../../frontend");

export async function buildApp(): Promise<FastifyInstance> {
  const fastify = Fastify({
    logger: true,
    ajv: {
      customOptions: {
        allErrors: true
      }
    }
  });

  await fastify.register(cors, {
    origin: true
  });

  await fastify.register(jwt, {
    secret: process.env.JWT_SECRET || "development-secret",
    sign: {
      expiresIn: process.env.JWT_EXPIRES_IN || "1h"
    }
  });

  fastify.setErrorHandler(errorHandler);

  await connectDatabase();

  await fastify.register(authRoutes, { prefix: "/api/auth" });
  await fastify.register(taskRoutes, { prefix: "/api/tasks" });

  await fastify.register(fastifyStatic, {
    root: frontendRoot,
    prefix: "/",
    decorateReply: false
  });

  fastify.get("/", async (_request, reply) => {
    return reply.redirect("/pages/home/index.html");
  });

  return fastify;
}
