import { Component } from '@angular/core';
import {
  CarouselComponent,
  CarouselModule,
  OwlOptions,
} from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-main-slaider',
  imports: [CarouselModule],
  templateUrl: './main-slaider.component.html',
  styleUrl: './main-slaider.component.scss',
})
export class MainSlaiderComponent {
  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    navText: ['Prev', 'Next'],
    autoplay: true,
    autoplayTimeout: 3000,
    center: true,
    autoplayHoverPause:true,
    responsive: {
      0: {
        items: 1,
      },
    },
    nav: true,
  };
}
