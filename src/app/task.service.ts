import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Task } from './models';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private _tasks: Task[] = [
    {
      id: 1,
      title: 'Buy groceries',
      completed: false,
      dueDate: '',
      createdAt: new Date().toISOString(),
    },
    {
      id: 2,
      title: 'Finish assignment',
      completed: false,
      dueDate: '',
      createdAt: new Date().toISOString(),
    },
  ];

  private tasksSubject = new BehaviorSubject<Task[]>(this._tasks);
  tasks$ = this.tasksSubject.asObservable();

  addTask(title: string, description?: string, dueDate?: string) {
    const t: Task = {
      id: Date.now(),
      title,
      description,
      completed: false,
      dueDate: dueDate || '',
      createdAt: new Date().toISOString(),
    };
    this._tasks = [t, ...this._tasks];
    this.tasksSubject.next(this._tasks);
  }

  toggleTask(id: number) {
    this._tasks = this._tasks.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    this.tasksSubject.next(this._tasks);
  }

  deleteTask(id: number) {
    this._tasks = this._tasks.filter((t) => t.id !== id);
    this.tasksSubject.next(this._tasks);
  }

  updateTask(id: number, update: Partial<Task>) {
    this._tasks = this._tasks.map((t) =>
      t.id === id ? { ...t, ...update } : t
    );
    this.tasksSubject.next(this._tasks);
  }
}
