import { Component, OnInit, computed, inject,signal } from '@angular/core';
import { TaskStore } from '../../application/task.store';
import { Task } from '../../../../features/tasks/domain/model/task.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.scss'],
  standalone: true,
  imports: [FormsModule, CommonModule]
})
export class TaskListComponent implements OnInit {
  taskStore = inject(TaskStore);
  router = inject(Router);

search = signal<string>('');
  filterStatus = signal<'all' | 'pendiente' | 'completada'>('all');
  filterPriority = signal<'all' | 'baja' | 'media' | 'alta'>('all');

  ngOnInit(): void {
    this.taskStore.loadAll(); 
  }

  filteredTasks = computed(() => {
    const term = this.search().toLowerCase().trim();
    const status = this.filterStatus();
    const priority = this.filterPriority();

    return this.taskStore.tasks().filter(t =>
      (status === 'all' || t.status === status) &&
      (priority === 'all' || t.priority === priority) &&
      (
        (t.title ?? '').toLowerCase().includes(term) ||
        (t.description ?? '').toLowerCase().includes(term)
      )
    );
  });

  goToCreate() {
    this.router.navigate(['/create']);
  }

  confirmDelete(task: Task) {
    const ok = confirm(`¿Seguro que deseas eliminar la tarea "${task.title}"?`);
    if (ok) {
      this.taskStore.delete(task.id);
    }
  }

  // Navegar a editar tarea
  editTask(task: Task) {
    this.router.navigate(['/edit', task.id]);
  }
}