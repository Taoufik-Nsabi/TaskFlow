import { Component, computed, signal } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { TaskItem } from '../models/task-item';
import { TitleColorPipe } from '../pipes/title-color.pipe';

@Component({
  selector: 'app-task',
  imports: [DatePipe, UpperCasePipe, TitleColorPipe],
  templateUrl: './task.html'
})
export class TaskComponent {
  private nextId = 1;
  readonly heading = signal('My tasks');
  readonly canDeleteTitle = signal(false);
  readonly tasks = signal<TaskItem[]>([]);
  readonly count = computed(() => this.tasks().length);

  rename(): void {
    this.heading.set('Tasks for today');
    this.canDeleteTitle.set(true);
  }

  deleteTitle(): void {
    if (!this.canDeleteTitle()) return;
    this.heading.set('');
    this.canDeleteTitle.set(false);
  }

  addTask(rawTitle: string): boolean {
    const title = rawTitle.trim();
    if (!title) return false;
    const task = { id: this.nextId++, title, createdAt: new Date() };
    this.tasks.update(current => [...current, task]);
    return true;
  }

  addExample(): void {
    this.addTask(this.count() % 2 === 0 ? 'Read' : 'Prepare presentation');
  }

  removeTask(id: number): void {
    this.tasks.update(current => current.filter(task => task.id !== id));
  }

  clearTasks(): void {
    this.tasks.set([]);
  }
}
