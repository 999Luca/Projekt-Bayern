import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  crestSrc = '/images/fc-bayern-crest-official.png';

  onCrestError(): void {
    this.crestSrc = '/images/fcb-crest.svg';
  }
}
