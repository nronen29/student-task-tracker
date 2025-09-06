import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css'
})
export class NewTaskComponent {
  @Output() cancel = new EventEmitter<void>();
  @Output() addTask = new EventEmitter<{ title: string, summary: string, dueDate: string, priority: 'high' | 'medium' | 'low', category: string }>();

  enteredTitle = '';
  enteredSummary = '';
  enteredDate = '';
  enteredPriority: 'high' | 'medium' | 'low' = 'medium';
  enteredCategory = '';

  commonCategories = [
    'Computer Science', 'Mathematics', 'Physics', 'Chemistry', 'Biology',
    'History', 'English', 'Literature', 'Psychology', 'Economics',
    'Art', 'Music', 'Philosophy', 'Other'
  ];

  onCancel() {
    this.cancel.emit();
  }

  onSubmit() {
    if (this.enteredTitle.trim() && this.enteredSummary.trim() && this.enteredDate && this.enteredCategory.trim()) {
      this.addTask.emit({
        title: this.enteredTitle.trim(),
        summary: this.enteredSummary.trim(),
        dueDate: this.enteredDate,
        priority: this.enteredPriority,
        category: this.enteredCategory.trim()
      });

      // Reset form
      this.enteredTitle = '';
      this.enteredSummary = '';
      this.enteredDate = '';
      this.enteredPriority = 'medium';
      this.enteredCategory = '';
    }
  }
}
