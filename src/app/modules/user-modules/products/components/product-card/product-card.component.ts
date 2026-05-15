import { Component, Input } from '@angular/core';
import { Products } from '../../models/product';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../cart/services/cart.service';
import { inject } from '@angular/core';
import { ToastService } from '../../../../../shared/toast.service';

@Component({
  selector: 'product-card',
  imports: [RouterLink],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss',
})
export class ProductCardComponent {
  @Input() product!: Products;

  private readonly cartService = inject(CartService);
  private readonly toast = inject(ToastService);
  // <-- 4. الدالة هنا في مكانها الصح
  addToMyCart() {
    console.log(this.product);

    // بنبعت الـ product اللي في الكارت للسيرفس
    this.cartService.addToCart(this.product);

    // لو حابب تشوف الداتا في الكونسول (اختياري)
    this.toast.success('Done✅');
    // نطلع رسالة النجاح مباشرة
  }
}
