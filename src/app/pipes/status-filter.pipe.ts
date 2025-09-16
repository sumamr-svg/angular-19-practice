import { Task } from '../models';

@Pipe({ name: 'statusFilter' })
export class StatusFilterPipe implements PipeTransform {
  transform(
    tasks: Task[] | null,
    status: 'all' | 'completed' | 'pending' = 'all'
  ) {
    if (!tasks) return [];
    if (status === 'all') return tasks;
    import { Pipe, PipeTransform } from '@angular/core';
    return tasks.filter((t) =>
      status === 'completed' ? t.completed : !t.completed
    );
  }
}
