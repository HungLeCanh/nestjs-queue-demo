import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Job } from "bullmq";
import { QueueName } from "src/app.interface";
let count = 0;// test variable for reject
@Processor(QueueName.EMAIL)
export class UsersConsumer extends WorkerHost {
  async process(job: Job<any, any, string>): Promise<any> {
    count++;
    console.log('running job number: ' + count);
    
    const result = await this.sendEmail(
      job.data.email,
      job.data.subject,
      job.data.message,
    )
    console.log(result);
    
  }

  async sendEmail(to: String, subject: string, message: string) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (count < 3) {
          reject(`Send email to ${to} failed`)
        }
        resolve(
          `Email send to ${to}, subject: ${subject}, message: ${message}`
        )
      }, 3000)
    })
  }
}