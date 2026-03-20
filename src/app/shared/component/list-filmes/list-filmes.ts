import { Component, Input, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardFilme } from '../card-filme/card-filme';

@Component({
  selector: 'app-list-filmes',
  standalone: true,
  imports: [CommonModule, CardFilme],
  templateUrl: './list-filmes.html',
})
export class ListFilmes {

  @Input() titulo: string = '';
  @Input() filmes: any[] = [];

  @ViewChild('carousel') carousel!: ElementRef;

  scroll(direction: 'left' | 'right') {
    const el = this.carousel.nativeElement;
    const scrollAmount = 300;

    if (direction === 'left') {
      el.scrollLeft -= scrollAmount;
    } else {
      el.scrollLeft += scrollAmount;
    }
  }
}
