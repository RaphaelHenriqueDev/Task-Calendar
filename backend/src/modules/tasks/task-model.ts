import {
  AllowNull,
  BelongsTo,
  Column,
  CreatedAt,
  DataType,
  Default,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
  UpdatedAt
} from "sequelize-typescript";
import { UserModel } from "../users/user-model";

export type TaskStatus = "pending" | "done";

export interface TaskAttributes {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  dueDate: string | null;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export type TaskCreationAttributes = Omit<TaskAttributes, "createdAt" | "updatedAt">;

@Table({
  tableName: "tasks",
  timestamps: true,
  underscored: true
})
export class TaskModel extends Model<TaskAttributes, TaskCreationAttributes> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare title: string;

  @AllowNull(true)
  @Column(DataType.TEXT)
  declare description: string | null;

  @AllowNull(false)
  @Default("pending")
  @Column(DataType.ENUM("pending", "done"))
  declare status: TaskStatus;

  @AllowNull(true)
  @Column({ type: DataType.DATEONLY, field: "due_date" })
  declare dueDate: string | null;

  @ForeignKey(() => UserModel)
  @AllowNull(false)
  @Column({ type: DataType.UUID, field: "user_id" })
  declare userId: string;

  @CreatedAt
  @Column({ type: DataType.DATE, field: "created_at" })
  declare createdAt: Date;

  @UpdatedAt
  @Column({ type: DataType.DATE, field: "updated_at" })
  declare updatedAt: Date;

  @BelongsTo(() => UserModel)
  declare user?: UserModel;
}
