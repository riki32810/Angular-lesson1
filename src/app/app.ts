import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Identity } from './identity/identity';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Identity],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  protected readonly title = signal('lesson1');
}
