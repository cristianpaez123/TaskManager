import { Injectable } from '@angular/core';
import { TaskRepository } from '../repository/task.repository';
import { Task } from '../model/task.model';

@Injectable({ providedIn: 'root' })
export class UpdateTaskUseCase {
  constructor(private repo: TaskRepository) { }

  execute(task: Task) {
    return this.repo.update(task);
  }
}