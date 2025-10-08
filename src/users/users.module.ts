import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { BullModule } from '@nestjs/bullmq';
import { QueueName } from 'src/app.interface';
import { UsersConsumer } from './users.consumer';

@Module({
  controllers: [UsersController],
  providers: [UsersService, UsersConsumer],
  imports: [
    BullModule.registerQueue({
      name: QueueName.EMAIL,
    }),
  ],
})
export class UsersModule {}
