import { Injectable, inject } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Task, TaskId } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {

  private readonly STORAGE_KEY = 'todo.tasks.v1';


  private readonly _tasks$ = new BehaviorSubject<Task[]>(this.loadFromStorage());
  readonly tasks$ = this._tasks$.asObservable();


  private saveToStorage(tasks: Task[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tasks));
  }

  private loadFromStorage(): Task[] {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Task[]) : [];
    } catch {
      return [];
    }
  }

  private update(updater: (curr: Task[]) => Task[]): void {
    const next = updater(this._tasks$.value);
    this._tasks$.next(next);
    this.saveToStorage(next);
  }

  private uuid(): string {

    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
      return crypto.randomUUID();
    }
    return 't_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  }


  add(title: string): void {
    const clean = title.trim();
    if (!clean) return;

    const task: Task = {
      id: this.uuid(),
      title: clean,
      completed: false,
      createdAt: Date.now(),
    };
    this.update((curr) => [task, ...curr]);
  }

  toggle(id: TaskId): void {
    this.update((curr) =>
      curr.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  remove(id: TaskId): void {
    this.update((curr) => curr.filter((t) => t.id !== id));
  }

  updateTitle(id: TaskId, title: string): void {
    const clean = title.trim();
    if (!clean) return;
    this.update((curr) => curr.map((t) => (t.id === id ? { ...t, title: clean } : t)));
  }

  clearCompleted(): void {
    this.update((curr) => curr.filter((t) => !t.completed));
  }
}
