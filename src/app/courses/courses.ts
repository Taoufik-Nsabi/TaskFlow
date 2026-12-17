import { Component, computed, effect, signal } from '@angular/core';

interface Course {
  id: number;
  name: string;
  available: boolean;
}

@Component({
  selector: 'app-courses',
  templateUrl: './courses.html'
})
export class CoursesComponent {
  private nextId = 4;
  readonly courses = signal<Course[]>([
    { id: 1, name: 'Angular fundamentals', available: true },
    { id: 2, name: 'Advanced TypeScript', available: false },
    { id: 3, name: 'Web application design', available: true }
  ]);
  readonly availableCourses = computed(() => this.courses().filter(course => course.available));

  constructor() {
    effect(() => console.log('Available courses:', this.availableCourses().map(course => course.name)));
  }

  addCourse(rawName: string): boolean {
    const name = rawName.trim();
    if (!name) return false;
    this.courses.update(items => [...items, { id: this.nextId++, name, available: true }]);
    return true;
  }

  clearCourses(): void {
    this.courses.set([]);
  }
}
