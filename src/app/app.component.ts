import { Component } from '@angular/core';
import { TaskService } from './task.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  newTitle = '';
  newDue = '';
  newDesc = '';

  constructor(public taskService: TaskService) {}

  add() {
    if (!this.newTitle.trim()) return;
    this.taskService.addTask(this.newTitle, this.newDesc, this.newDue);
    this.newTitle = '';
    this.newDesc = '';
    this.newDue = '';
  }
}
