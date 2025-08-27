import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Task } from '../model/task.model';
import { TaskRepository } from '../repository/task.repository';

@Injectable({
  providedIn: 'root'
})
export class GetTasksUseCase {
  constructor(private taskRepository: TaskRepository) { }

  execute(): Observable<Task[]> {
    return this.taskRepository.getAll();
  }
}