import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';

// Servicio y modelo
import { TaskService } from './services/task.service';
import { Task } from './models/task.model';

// Componentes hijos
import { TaskFormComponent } from './components/task-form-component/task-form.component';
import { TaskListComponent } from './components/task-list-component/task-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TaskFormComponent, TaskListComponent],
  template: `

<app-task-form (createTask)="onCreate($event)"></app-task-form>


    <app-task-list
      [tasks]="tasks$ | async"
      (toggleTask)="onToggle($event)"
      (deleteTask)="onDelete($event)"
      (clearCompleted)="onClearCompleted()"
    ></app-task-list>
  `,
})
export class AppComponent {

  private readonly taskService = inject(TaskService);


  readonly tasks$: Observable<Task[]> = this.taskService.tasks$;


  onCreate(title: string) {
    console.log('createTask =>', title); // debug opcional
    this.taskService.add(title);
  }
  onToggle(id: string) { this.taskService.toggle(id); }
  onDelete(id: string) { this.taskService.remove(id); }
  onClearCompleted() { this.taskService.clearCompleted(); }
}
