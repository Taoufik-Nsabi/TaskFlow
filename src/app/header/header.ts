import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html'
})
export class HeaderComponent {
  readonly title = signal('TaskFlow');
  readonly renamed = signal(false);

  rename(): void {
    this.title.set('My Workspace');
    this.renamed.set(true);
  }

  removeTitle(): void {
    if (!this.renamed()) return;
    this.title.set('');
    this.renamed.set(false);
  }

  restoreTitle(): void {
    this.title.set('TaskFlow');
    this.renamed.set(false);
  }
}
