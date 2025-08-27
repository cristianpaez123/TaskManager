import { Injectable } from '@angular/core';
import { TaskRepository } from '../repository/task.repository';
import { Task } from '../model/task.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AddTaskUseCase {
  constructor(private repo: TaskRepository) { }

  execute(task: Omit<Task, 'id'>): Observable<Task> {
    return this.repo.add(task);
  }
}