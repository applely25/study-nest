import { Module } from '@nestjs/common';
import { UserController } from '../controllers/http';
import { UserService } from '../services';
import { UserRepository } from '../../infrastructure/database/repositories';

@Module({
  controllers: [UserController],
  providers: [UserService, UserRepository],
  exports: [UserService],
})
export class UserModule {}
