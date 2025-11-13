import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Todo, TodoSchema } from './dolist.schema';
import { DolistController } from './dolist.controller';
import { DolistService } from './dolist.service';

@Module({
    imports: [
        MongooseModule.forFeature([{ name: Todo.name, schema: TodoSchema }])
    ],
    controllers:[DolistController],
    providers:[DolistService],
})
export class DolistModule {}
