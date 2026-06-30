import type { FastifyInstance } from "fastify";
import { authMiddleware } from "../../shared/middlewares/auth-middleware";
import { TaskController } from "./task-controller";
import {
  createTaskSchema,
  listTasksSchema,
  taskParamsSchema,
  updateTaskSchema,
  updateTaskStatusSchema
} from "./task-schemas";

export async function taskRoutes(fastify: FastifyInstance): Promise<void> {
  const controller = new TaskController();

  fastify.addHook("preHandler", authMiddleware);

  fastify.get("/", { schema: listTasksSchema }, controller.list);
  fastify.get("/:id", { schema: taskParamsSchema }, controller.getById);
  fastify.post("/", { schema: createTaskSchema }, controller.create);
  fastify.put("/:id", { schema: updateTaskSchema }, controller.update);
  fastify.patch("/:id/status", { schema: updateTaskStatusSchema }, controller.updateStatus);
  fastify.delete("/:id", { schema: taskParamsSchema }, controller.delete);
}
