import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule
  ],
  template: `
    <mat-card class="task-form">
      <form (submit)="submit($event)" class="form-row" autocomplete="off">
        <mat-form-field appearance="outline" class="flex-1">
          <mat-label>Nueva tarea</mat-label>
          <input matInput [formControl]="title" placeholder="Ej. Comprar pan" />
          <mat-error *ngIf="title.invalid && title.touched">
            Escribe entre 1 y 200 caracteres.
          </mat-error>
        </mat-form-field>

        <button mat-raised-button color="primary" type="submit" [disabled]="title.invalid">
          Agregar
        </button>
      </form>
    </mat-card>
  `,
  styles: [`
    .task-form { padding: 16px; }
    .form-row { display: flex; gap: 12px; align-items: flex-start; }
    .flex-1 { flex: 1; }
  `]
})
export class TaskFormComponent {

  title = new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(200)] });

  @Output() createTask = new EventEmitter<string>();

  submit(evt?: Event): void {
    evt?.preventDefault();
    if (this.title.invalid) {
      this.title.markAsTouched();
      return;
    }
    this.createTask.emit(this.title.value.trim());
    this.title.setValue('');
  }

}
