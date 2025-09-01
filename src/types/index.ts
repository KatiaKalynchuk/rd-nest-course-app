import { CreateUserDto } from '../users/dto/create-user.dto';

export type TokenPayload = {
  sub: CreateUserDto['id'];
  email: CreateUserDto['email'];
};
