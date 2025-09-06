import { Component, Input, Output, EventEmitter } from '@angular/core';
import { DatePipe } from '@angular/common';
import { type task } from './task.model';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent {
  @Input({ required: true }) task!: task;
  @Output() completeTask = new EventEmitter<string>();
  @Output() updateProgress = new EventEmitter<{ taskId: string, progress: number }>();

  // Make Math available in template
  Math = Math;

  onCompleteTask() {
    this.completeTask.emit(this.task.id);
  }

  onProgressChange(event: Event) {
    const target = event.target as HTMLInputElement;
    const progress = parseInt(target.value);
    this.updateProgress.emit({ taskId: this.task.id, progress });
  }

  getDaysUntilDue(): number {
    const today = new Date();
    const dueDate = new Date(this.task.dueDate);
    const diffTime = dueDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  getDeadlineStatus(): 'overdue' | 'urgent' | 'soon' | 'normal' {
    const days = this.getDaysUntilDue();
    if (days < 0) return 'overdue';
    if (days <= 1) return 'urgent';
    if (days <= 3) return 'soon';
    return 'normal';
  }

  getPriorityClass(): string {
    return `priority-${this.task.priority}`;
  }
}
