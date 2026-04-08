import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'fc-bayern-dashboard';
  crestSrc = '/images/fc-bayern-crest-official.png';

  onCrestError(): void {
    this.crestSrc = '/images/fcb-crest.svg';
  }
}
