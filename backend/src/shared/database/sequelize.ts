import path from "node:path";
import { Sequelize } from "sequelize-typescript";
import { TaskModel } from "../../modules/tasks/task-model";
import { UserModel } from "../../modules/users/user-model";

const storage = process.env.DATABASE_STORAGE || path.resolve(process.cwd(), "data", "database.sqlite");

export const sequelize = new Sequelize({
  dialect: "sqlite",
  storage,
  logging: false,
  models: [UserModel, TaskModel]
});

export async function connectDatabase(): Promise<void> {
  await sequelize.authenticate();
}
