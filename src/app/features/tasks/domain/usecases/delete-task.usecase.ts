import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TaskRepository } from '../repository/task.repository';

@Injectable({ providedIn: 'root' })
export class DeleteTaskUseCase {
  constructor(private taskRepository: TaskRepository) { }

  execute(id: number): Observable<void> {
    return this.taskRepository.delete(id);
  }
}
