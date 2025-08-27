import { Component, signal } from '@angular/core';
import { RouterOutlet,RouterLink,RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,FormsModule,RouterLink,RouterLinkActive,],
  templateUrl: './app.html',
 styleUrls: ['./app.scss']})
export class App {
  protected readonly title = signal('task-manager');
}
