import { Injectable } from '@angular/core';
import { TaskRepository } from '../domain/repository/task.repository';
import { Task } from '../domain/model/task.model';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LocalTaskRepository extends TaskRepository {
  private STORAGE_KEY = 'tasks';

  private loadFromStorage(): Task[] {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  }

  private saveToStorage(tasks: Task[]) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tasks));
  }

  override getAll(): Observable<Task[]> {
    const tasks = this.loadFromStorage();
    return of(tasks);
  }

  override add(task: Omit<Task, 'id'>): Observable<Task> {
    const tasks = this.loadFromStorage();
    const newId = tasks.length ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
    const newTask: Task = { ...task, id: newId };
    tasks.push(newTask);
    this.saveToStorage(tasks);
    return of(newTask);
  }

  override update(task: Task): Observable<void> {
    const tasks = this.loadFromStorage();
    const index = tasks.findIndex(t => t.id === task.id);
    if (index !== -1) {
      tasks[index] = task;
      this.saveToStorage(tasks);
    }
    return of(void 0);
  }

  override delete(id: number): Observable<void> {
    let tasks = this.loadFromStorage();
    tasks = tasks.filter(t => t.id !== id);
    this.saveToStorage(tasks);
    return of(void 0);
  }
}
