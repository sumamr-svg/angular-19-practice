import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../models';

@Component({
  selector: 'app-task-item',
  templateUrl: './task-item.component.html',
  styleUrls: ['./task-item.component.css'],
})
export class TaskItemComponent {
  @Input() task!: Task; // parent -> child
  @Output() deleteTask = new EventEmitter<number>(); // child -> parent
  @Output() toggle = new EventEmitter<number>();

  editing = false;
  editTitle = '';

  startEdit() {
    this.editing = true;
    this.editTitle = this.task.title;
  }

  saveEdit() {
    this.editing = false;
    // Emit update via a custom event? We'll use service pattern in parent
    // For simplicity, we'll emit toggle when saving title change via output pattern
    // but main app can call TaskService directly if needed. Here we just update locally.
    this.task.title = this.editTitle;
  }

  onDelete() {
    this.deleteTask.emit(this.task.id);
  }
  onToggle() {
    this.toggle.emit(this.task.id);
  }

  isOverdue() {
    if (!this.task.dueDate) return false;
    return new Date(this.task.dueDate) < new Date() && !this.task.completed;
  }
}
