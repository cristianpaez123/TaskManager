import { signalStore, withState, withMethods, patchState } from '@ngrx/signals';
import { Task } from '../domain/model/task.model';
import { inject } from '@angular/core';
import { AddTaskUseCase } from '../domain/usecases/add-task.usecase';
import { UpdateTaskUseCase } from '../domain/usecases/update-task.usecase';
import { DeleteTaskUseCase } from '../domain/usecases/delete-task.usecase';
import { GetTasksUseCase } from '../domain/usecases/get-tasks.usecase';

interface TaskState {
  tasks: Task[];
}

const initialState: TaskState = { tasks: [] };

export const TaskStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store) => {
    const addTask = inject(AddTaskUseCase);
    const updateTask = inject(UpdateTaskUseCase);
    const deleteTask = inject(DeleteTaskUseCase);
    const getTasks = inject(GetTasksUseCase);

    const loadFromStorage = () => {
      const saved = localStorage.getItem('tasks');
      if (saved) {
        patchState(store, { tasks: JSON.parse(saved) });
      }
    };

    const saveToStorage = () => {
      localStorage.setItem('tasks', JSON.stringify(store.tasks()));
    };

    return {
      loadAll() {
        loadFromStorage();
        getTasks.execute().subscribe(tasks => {
          patchState(store, { tasks });
          saveToStorage();
        });
      },
      add(task: Omit<Task, 'id'>) {
        addTask.execute(task).subscribe({
          next: (newTask) => {
            patchState(store, { tasks: [...store.tasks(), newTask] });
            saveToStorage();
          },
          error: (err) => console.error('Error al agregar tarea', err)
        });
      },
      update(task: Task) {
        updateTask.execute(task).subscribe({
          next: () => {
            patchState(store, {
              tasks: store.tasks().map(t => t.id === task.id ? task : t)
            });
            saveToStorage();
          },
          error: (err) => console.error(err)
        });
      },
      delete(id: number) {
        deleteTask.execute(id).subscribe({
          next: () => {
            patchState(store, {
              tasks: store.tasks().filter(t => t.id !== id)
            });
            saveToStorage();
          },
          error: (err) => console.error('Error al eliminar tarea', err)
        });
      }
    };
  })
);