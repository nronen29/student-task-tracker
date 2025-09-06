import { Component, Input, Output, EventEmitter } from '@angular/core';
import { TaskComponent } from "./task/task.component";
import { NewTaskComponent } from "./new-task/new-task.component";


@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [TaskComponent, NewTaskComponent],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent {

  @Input({ required: true }) name!: string;
  @Input({ required: true }) userId!: string;
  isAddingTask = false;
  tasks = [
    {
      id: 't1',
      userId: 'u1',
      title: 'Computer Science Final Project',
      summary: 'Complete the web application development project for CS 401 course.',
      dueDate: '2024-12-15',
      priority: 'high' as const,
      category: 'Computer Science',
      completed: false,
      progress: 45
    },
    {
      id: 't2',
      userId: 'u1',
      title: 'Mathematics Assignment 3',
      summary: 'Solve calculus problems chapter 7-9 for MATH 201',
      dueDate: '2024-12-20',
      priority: 'medium' as const,
      category: 'Mathematics',
      completed: false,
      progress: 20
    },
    {
      id: 't3',
      userId: 'u3',
      title: 'History Essay',
      summary: 'Write 2000-word essay on World War II impact on modern society',
      dueDate: '2024-12-10',
      priority: 'high' as const,
      category: 'History',
      completed: false,
      progress: 75
    },
    {
      id: 't4',
      userId: 'u3',
      title: 'Physics Lab Report',
      summary: 'Complete lab report for quantum mechanics experiment',
      dueDate: '2024-12-18',
      priority: 'medium' as const,
      category: 'Physics',
      completed: false,
      progress: 60
    },
    {
      id: 't5',
      userId: 'u2',
      title: 'Literature Review',
      summary: 'Read and analyze 5 poems for English Literature course',
      dueDate: '2024-12-12',
      priority: 'low' as const,
      category: 'English',
      completed: false,
      progress: 0
    }
  ]

  get selectedUserTasks() {
    return this.tasks
      .filter((task) => task.userId === this.userId && !task.completed)
      .sort((a, b) => {
        // Sort by priority first (high -> medium -> low)
        const priorityOrder = { 'high': 0, 'medium': 1, 'low': 2 };
        if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
          return priorityOrder[a.priority] - priorityOrder[b.priority];
        }
        // Then sort by due date
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      });
  }
  onCompleteTask(taskId: string) {
    this.tasks = this.tasks.filter((task) => task.id != taskId)
  }

  onStartAddTask() {
    this.isAddingTask = true;
  }
  onCancelAddTask() {
    this.isAddingTask = false;
  }

  onAddTask(taskData: { title: string, summary: string, dueDate: string, priority: 'high' | 'medium' | 'low', category: string }) {
    const newTask = {
      id: 't' + (this.tasks.length + 1),
      userId: this.userId,
      title: taskData.title,
      summary: taskData.summary,
      dueDate: taskData.dueDate,
      priority: taskData.priority,
      category: taskData.category,
      completed: false,
      progress: 0
    };
    this.tasks.push(newTask);
    this.isAddingTask = false;
  }

  onUpdateProgress(taskId: string, progress: number) {
    const task = this.tasks.find(t => t.id === taskId);
    if (task) {
      task.progress = progress;
      if (progress === 100) {
        task.completed = true;
      }
    }
  }

  getHighPriorityCount(): number {
    return this.selectedUserTasks.filter(task => task.priority === 'high').length;
  }

  getOverdueCount(): number {
    const today = new Date();
    return this.selectedUserTasks.filter(task => {
      const dueDate = new Date(task.dueDate);
      return dueDate < today;
    }).length;
  }

  getAverageProgress(): number {
    const tasks = this.selectedUserTasks;
    if (tasks.length === 0) return 0;
    const totalProgress = tasks.reduce((sum, task) => sum + task.progress, 0);
    return Math.round(totalProgress / tasks.length);
  }

}
