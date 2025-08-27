import { Observable } from 'rxjs';
import { Task } from '../model/task.model';

export abstract class TaskRepository {
  abstract getAll(): Observable<Task[]>;
  abstract add(task: Omit<Task, 'id'>): Observable<Task>;
  abstract update(task: Task): Observable<void>;
  abstract delete(id: number): Observable<void>;
}