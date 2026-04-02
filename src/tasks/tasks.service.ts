import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  private tasks = [{ id: 1, title: 'Learn NestJS', done: false }];

  findAll(done?: boolean, search?: string) {
    let tasks = this.tasks;

    if (done !== undefined) {
      tasks = tasks.filter((task) => task.done === done);
    }

    const normalizedSearch = search?.trim().toLowerCase();

    if (normalizedSearch) {
      tasks = tasks.filter((task) =>
        task.title.toLowerCase().includes(normalizedSearch),
      );
    }

    return tasks;
  }

  findOne(id: number) {
    const task = this.tasks.find((task) => task.id === id);

    if (!task) throw new NotFoundException('Task not found!');

    return task;
  }

  create({ title }: CreateTaskDto) {
    const newTask = {
      id: this.tasks.length + 1,
      title,
      done: false,
    };

    this.tasks.push(newTask);
    return newTask;
  }

  update(id: number, attrs: UpdateTaskDto) {
    const task = this.findOne(id);

    const updates = Object.fromEntries(
      Object.entries(attrs).filter(([, value]) => value !== undefined),
    );

    Object.assign(task, updates);

    return task;
  }

  delete(id: number) {
    const task = this.findOne(id);

    this.tasks = this.tasks.filter((el) => el.id !== task.id);

    return task;
  }
}
