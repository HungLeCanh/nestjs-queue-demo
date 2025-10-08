import { InjectQueue } from '@nestjs/bullmq';
import { Injectable } from '@nestjs/common';
import { Queue } from 'bullmq';
import { QueueName } from 'src/app.interface';

@Injectable()
export class UsersService {
  constructor(@InjectQueue(QueueName.EMAIL) private emailQueue: Queue) { }
  async createUser(body: any) {
    // logic ...
    await this.emailQueue.add('sendEmail', {
      email: body.email,
      subject: 'tesst',
      message: 'hello ' + body.email,
    },
      {
        delay: 3000,
        attempts: 3, // retry times
        backoff: 1000,
      }
    );
    // console.log(job);
  }
}
