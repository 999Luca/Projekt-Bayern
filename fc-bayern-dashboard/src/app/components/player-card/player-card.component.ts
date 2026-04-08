import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { createPlayerAvatar, getPlayerImageUrl } from '../../shared/player-images';

@Component({
  selector: 'app-player-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './player-card.component.html',
  styleUrl: './player-card.component.scss'
})
export class PlayerCardComponent {
  @Input() name: string = '';
  @Input() position: string = '';
  @Input() number: number = 0;
  @Input() role?: string;
  @Input() nationality: string = '';
  @Input() age?: number;
  @Input() goals?: number;
  @Input() assists?: number;
  @Input() formIndex?: number;
  @Input() imageUrl: string = '';
  @Output() openDetails = new EventEmitter<void>();

  get resolvedImageUrl(): string {
    if (this.imageUrl.trim().length > 0) {
      return this.imageUrl;
    }

    const mappedImage = getPlayerImageUrl(this.name);
    return mappedImage || this.createInlineAvatar();
  }

  onOpenDetails(): void {
    this.openDetails.emit();
  }

  onImageError(event: Event): void {
    const image = event.target as HTMLImageElement;
    image.src = this.createInlineAvatar();
  }

  private createInlineAvatar(): string {
    return createPlayerAvatar(this.name, this.number);
  }
}