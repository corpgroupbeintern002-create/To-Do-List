import { Body, Controller, Delete, Get, Param, Patch, Post, Put } from '@nestjs/common';
import { Todo } from './dolist.schema';
import { DolistService } from './dolist.service';

@Controller('dolist')
export class DolistController {
    constructor(private readonly dolistService: DolistService ){}
    @Post()
    async addDoList(@Body() data: Partial<Todo>){
        return this.dolistService.createTodo(data);
    }

    @Get(':get')
    async getAllData(){
        return this.dolistService.getAllDoList();
    }

    @Get(':id')
    async getListById(@Param('id') id:string){
        return this.dolistService.getDoListById(id);
    }

    @Put(':id')
    async updateTheDataOfToDoList(@Param('id')id:string, @Body() data: Partial<Todo>,){
        return this.dolistService.updateDoList(id,data);
    }

    @Patch(':id')
    async patchTheDoList(@Param('id') id:string,@Body() data: Partial<Todo>){
        return this.dolistService.patchData(id,data);
    }

    @Delete(':id')
    async deleteDatausingId(@Param('id')id:string){
        return this.dolistService.deletebyId(id);
    }
}
