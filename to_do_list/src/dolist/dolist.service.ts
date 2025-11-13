import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Todo, TodoDocument } from './dolist.schema';
import { Model } from 'mongoose';

@Injectable()
export class DolistService {
    constructor(
        @InjectModel(Todo.name) private todoModel:
        Model<TodoDocument>
    ){}

    async createTodo(data : Partial<Todo>): Promise<Todo>{
        const newTodo=new this.todoModel(data);
        return newTodo.save();
    }

    async getAllDoList(): Promise<Todo[]>{
        return this.todoModel.find().exec();
    }

    async getDoListById(id:string):Promise<Todo | null>{
        return this.todoModel.findById(id).exec();
    }

    async updateDoList(id:string,data:Partial<Todo>):Promise< Todo | null >{
        //return this.todoModel.findByIdAndUpdate(id,data,{new:true}).exec();
        const updated=await this.todoModel.findByIdAndUpdate(id,{
            title:data.title??null,
            description: data. description?? null,
            isDone : data .isDone?? null,
        },{overwrite:true,new: true})
        return updated;
    }

    async patchData(id : string , data :Partial<Todo>):Promise<Todo | null>{
        return this.todoModel.findByIdAndUpdate(id,data,{new:true}).exec();
    }

    async deletebyId(id: string): Promise<Todo | null>{
        return this.todoModel.findByIdAndDelete(id).exec();
    }
}
