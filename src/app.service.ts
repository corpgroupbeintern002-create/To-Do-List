import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  getInfos(): string{
    return 'Please Enter the To-Do-list and After Completion Kindly Finish !';
  }
}
