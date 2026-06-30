import type { FastifyReply, FastifyRequest } from "fastify";
import type { JwtPayload } from "../../shared/utils/jwt";
import { TaskService, type CreateTaskInput, type UpdateTaskInput } from "./task-service";
import type { TaskStatus } from "./task-model";

type AuthenticatedRequest = FastifyRequest & { user: JwtPayload };
type IdParams = { id: string };
type ListQuery = { status?: TaskStatus };

export class TaskController {
  constructor(private readonly taskService = new TaskService()) {}

  list = async (request: FastifyRequest<{ Querystring: ListQuery }>, reply: FastifyReply) => {
    const { userId } = (request as AuthenticatedRequest).user;
    const tasks = await this.taskService.list(userId, request.query.status);
    return reply.send({ success: true, data: { tasks } });
  };

  getById = async (request: FastifyRequest<{ Params: IdParams }>, reply: FastifyReply) => {
    const { userId } = (request as AuthenticatedRequest).user;
    const task = await this.taskService.getById(userId, request.params.id);
    return reply.send({ success: true, data: { task } });
  };

  create = async (request: FastifyRequest<{ Body: CreateTaskInput }>, reply: FastifyReply) => {
    const { userId } = (request as AuthenticatedRequest).user;
    const task = await this.taskService.create(userId, request.body);
    return reply.status(201).send({ success: true, data: { task } });
  };

  update = async (request: FastifyRequest<{ Params: IdParams; Body: UpdateTaskInput }>, reply: FastifyReply) => {
    const { userId } = (request as AuthenticatedRequest).user;
    const task = await this.taskService.update(userId, request.params.id, request.body);
    return reply.send({ success: true, data: { task } });
  };

  updateStatus = async (
    request: FastifyRequest<{ Params: IdParams; Body: { status: TaskStatus } }>,
    reply: FastifyReply
  ) => {
    const { userId } = (request as AuthenticatedRequest).user;
    const task = await this.taskService.updateStatus(userId, request.params.id, request.body.status);
    return reply.send({ success: true, data: { task } });
  };

  delete = async (request: FastifyRequest<{ Params: IdParams }>, reply: FastifyReply) => {
    const { userId } = (request as AuthenticatedRequest).user;
    await this.taskService.delete(userId, request.params.id);
    return reply.send({ success: true, data: { deleted: true } });
  };
}
