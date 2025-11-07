import { Test } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

describe('UsersController', () => {
  beforeEach(async () => {
    await Test.createTestingModule({
      controllers: [UsersController],
      providers: [UsersService],
    }).compile();
  });
});
