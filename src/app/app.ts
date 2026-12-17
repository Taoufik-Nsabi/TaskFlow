import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, RouterOutlet],
  template: '<app-header/><main class="workspace"><router-outlet/></main>'
})
export class AppComponent {}
