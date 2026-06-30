import { UserModel, type UserCreationAttributes } from "./user-model";

export class UserRepository {
  findById(id: string): Promise<UserModel | null> {
    return UserModel.findByPk(id);
  }

  findByEmail(email: string): Promise<UserModel | null> {
    return UserModel.findOne({ where: { email } });
  }

  create(user: UserCreationAttributes): Promise<UserModel> {
    return UserModel.create(user);
  }
}
