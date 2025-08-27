import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';

// 👉 Importa tu repositorio abstracto e implementación
import { TaskRepository } from './app/features/tasks/domain/repository/task.repository';
import { LocalTaskRepository } from './app/features/tasks/repositories/local-task.repository';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),

    { provide: TaskRepository, useClass: LocalTaskRepository }
  ]
}).catch(err => console.error(err));
