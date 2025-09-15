import { Component, EventEmitter, Input, Output, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskItemComponent } from '../task-item-component/task-item.component';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-list',
  styleUrls: ['./task-list.component.scss'],
  
  standalone: true,
  imports: [CommonModule, TaskItemComponent, MatCardModule, MatChipsModule, MatButtonModule],
  templateUrl: './task-list.component.html'
})
export class TaskListComponent {
  @Input() tasks: Task[] | null = [];
  @Output() toggleTask = new EventEmitter<string>();
  @Output() deleteTask = new EventEmitter<string>();
  @Output() clearCompleted = new EventEmitter<void>();

  trackById = (_: number, t: Task) => t.id;

  pendingCount = () => (this.tasks ?? []).filter(t => !t.completed).length;
  doneCount = () => (this.tasks ?? []).filter(t => t.completed).length;
}
