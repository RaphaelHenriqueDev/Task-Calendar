import { TaskModel, type TaskCreationAttributes, type TaskStatus } from "./task-model";

export interface TaskListFilters {
  userId: string;
  status?: TaskStatus;
}

export class TaskRepository {
  findByIdForUser(id: string, userId: string): Promise<TaskModel | null> {
    return TaskModel.findOne({ where: { id, userId } });
  }

  findAllForUser(filters: TaskListFilters): Promise<TaskModel[]> {
    return TaskModel.findAll({
      where: {
        userId: filters.userId,
        ...(filters.status ? { status: filters.status } : {})
      },
      order: [["createdAt", "DESC"]]
    });
  }

  create(task: TaskCreationAttributes): Promise<TaskModel> {
    return TaskModel.create(task);
  }

  async delete(task: TaskModel): Promise<void> {
    await task.destroy();
  }
}
