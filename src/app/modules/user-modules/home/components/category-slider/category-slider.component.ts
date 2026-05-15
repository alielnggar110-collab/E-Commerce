import { Component, inject, OnInit, signal } from '@angular/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { CategoryService } from '../../service/category.service';
import { Products } from '../../../products/models/product';

@Component({
  selector: 'app-category-slider',
  standalone: true,
  imports: [CarouselModule],
  templateUrl: './category-slider.component.html',
  styleUrl: './category-slider.component.scss',
})
export class CategorySliderComponent implements OnInit {
  private readonly categoryService = inject(CategoryService);

  productList = signal<Products[]>([]);

  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    navText: [
      '<span class="text-2xl">‹</span>',
      '<span class="text-2xl">›</span>',
    ],
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,
    nav: true,
    responsive: {
      0: { items: 2 },
      576: { items: 3 },
      768: { items: 4 },
      992: { items: 5 },
      1200: { items: 6 },
    },
  };

  ngOnInit(): void {
    this.getAllProducts();
  }

  getAllProducts(): void {
    this.categoryService.getProducts().subscribe({
      next: (res) => this.productList.set(res),
      error: (err) => console.error('Error loading products:', err),
    });
  }

  getImageUrl(images: string): string {
    return `public/${images}`;
  }
}
