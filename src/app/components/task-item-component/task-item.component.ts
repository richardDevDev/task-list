import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [CommonModule, MatCheckboxModule, MatIconModule, MatButtonModule],
  template: `
    <div class="task-item" [class.completed]="task?.completed">
      <mat-checkbox
        [checked]="task?.completed"
        (change)="toggle.emit(task!.id)"
        aria-label="Marcar como completada"
      ></mat-checkbox>

      <span class="title" [attr.aria-label]="task?.title">{{ task?.title }}</span>

      <button mat-icon-button color="warn" (click)="remove.emit(task!.id)" aria-label="Eliminar">
        <mat-icon>delete</mat-icon>
      </button>
    </div>
  `,
  styles: [`
    .task-item {
      display: grid;
      grid-template-columns: 40px 1fr 40px;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      border-radius: 12px;
      transition: background .2s ease;
    }
    .task-item:hover { background: rgba(0,0,0,0.04); }
    .title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .completed .title { text-decoration: line-through; opacity: .6; }
  `]
})
export class TaskItemComponent {
  @Input({ required: true }) task!: Task;
  @Output() toggle = new EventEmitter<string>();
  @Output() remove = new EventEmitter<string>();
}
