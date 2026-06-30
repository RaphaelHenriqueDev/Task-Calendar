import { AppError } from "../../shared/errors/app-error";
import { TaskModel, type TaskStatus } from "./task-model";
import { TaskRepository } from "./task-repository";

export interface TaskDto {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  dueDate: string | null;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskInput {
  title: string;
  description?: string | null;
  status?: TaskStatus;
  dueDate?: string | null;
}

export interface UpdateTaskInput {
  title: string;
  description?: string | null;
  status: TaskStatus;
  dueDate?: string | null;
}

export class TaskService {
  constructor(private readonly taskRepository = new TaskRepository()) {}

  async list(userId: string, status?: TaskStatus): Promise<TaskDto[]> {
    const tasks = await this.taskRepository.findAllForUser({ userId, status });
    return tasks.map((task) => this.toDto(task));
  }

  async getById(userId: string, id: string): Promise<TaskDto> {
    const task = await this.findByIdForUserOrFail(userId, id);
    return this.toDto(task);
  }

  async create(userId: string, input: CreateTaskInput): Promise<TaskDto> {
    const task = await this.taskRepository.create({
      id: crypto.randomUUID(),
      title: input.title,
      description: input.description ?? null,
      status: input.status ?? "pending",
      dueDate: input.dueDate ?? null,
      userId
    });

    return this.toDto(task);
  }

  async update(userId: string, id: string, input: UpdateTaskInput): Promise<TaskDto> {
    const task = await this.findByIdForUserOrFail(userId, id);

    task.title = input.title;
    task.description = input.description ?? null;
    task.status = input.status;
    task.dueDate = input.dueDate ?? null;

    await task.save();

    return this.toDto(task);
  }

  async updateStatus(userId: string, id: string, status: TaskStatus): Promise<TaskDto> {
    const task = await this.findByIdForUserOrFail(userId, id);
    task.status = status;
    await task.save();
    return this.toDto(task);
  }

  async delete(userId: string, id: string): Promise<void> {
    const task = await this.findByIdForUserOrFail(userId, id);
    await this.taskRepository.delete(task);
  }

  private async findByIdForUserOrFail(userId: string, id: string): Promise<TaskModel> {
    const task = await this.taskRepository.findByIdForUser(id, userId);

    if (!task) {
      throw new AppError("TASK_NOT_FOUND", "Tarefa nao encontrada", 404);
    }

    return task;
  }

  private toDto(task: TaskModel): TaskDto {
    return {
      id: task.id,
      title: task.title,
      description: task.description,
      status: task.status,
      dueDate: task.dueDate,
      userId: task.userId,
      createdAt: task.createdAt.toISOString(),
      updatedAt: task.updatedAt.toISOString()
    };
  }
}
