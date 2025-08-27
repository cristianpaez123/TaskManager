import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Task, TaskPriority, TaskStatus } from '../../domain/model/task.model';
import { TaskStore } from '../../application/task.store';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule, NgModel } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.html',
  styleUrls: ['./task-form.scss'],
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, FormsModule]
})
export class TaskFormComponent implements OnInit {
  form!: FormGroup;
  editingId?: number;

  priorities: TaskPriority[] = ['baja', 'media', 'alta'];
  statuses: TaskStatus[] = ['pendiente', 'completada'];

  taskStore = inject(TaskStore);
  fb = inject(FormBuilder);
  route = inject(ActivatedRoute);
  router = inject(Router);

  ngOnInit(): void {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: [''],
      deadline: ['', [Validators.required]],
      priority: ['media', Validators.required],
      status: ['pendiente', Validators.required],
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editingId = +id;
      const task = this.taskStore.tasks().find(t => t.id === this.editingId);
      if (task) this.form.patchValue(task);
    }
  }

  get f() { return this.form.controls; }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.value as Omit<Task, 'id'>;

    if (this.editingId) {
      const updated: Task = { id: this.editingId, ...value };
      this.taskStore.update(updated);
    } else {
      this.taskStore.add(value);
    }

    this.router.navigate(['/']);
  }

  cancel() {
    this.router.navigate(['/']);
  }
}