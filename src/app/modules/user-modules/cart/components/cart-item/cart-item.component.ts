import { Component, inject } from '@angular/core';
import { CartItem, CartService } from '../../services/cart.service';
import { CartItemDetails } from '../../models/cart.interface';
import { CommonModule } from '@angular/common'; // <-- 1. ضروري للـ @for و @if
import { ProductService } from '../../../products/services/product.service';
import { RouterLink } from '@angular/router'; // <-- 1. استدعيه فوق


@Component({
  selector: 'app-cart-item',
  imports: [RouterLink , CommonModule],
  templateUrl: './cart-item.component.html',
  styleUrl: './cart-item.component.scss',
})
export class CartItemComponent {
  private readonly cartservice = inject(CartService);

  cartItems: CartItem[] = [];

  ngOnInit(): void {
    this.loadCart();
  }
  loadCart() {
    this.cartItems = this.cartservice.getCart();
  }

  // دالة زيادة الكمية (بنبعت التغيير +1)
  increaseQuantity(productId: number) {
    this.cartservice.updateQuantity(productId, this.getQuantity(productId) + 1);
    this.loadCart(); // نعمل refresh للداتا في الشاشة
  }

  // دالة نقصان الكمية
  decreaseQuantity(productId: number) {
    const currentQty = this.getQuantity(productId);
    // لو الكمية 1، نقصها هتخليها 0، والـ Service مش هيمسحها، عشان كده بنمسحها يدوياً لو كانت 1
    if (currentQty === 1) {
      this.removeProduct(productId);
    } else {
      this.cartservice.updateQuantity(productId, currentQty - 1);
      this.loadCart();
    }
  }

  // دالة الحذف النهائي
  removeProduct(productId: number) {
    this.cartservice.removeFromCart(productId);
    this.loadCart();
  }

  // دالة حساب السعر الكلي
  getTotalPrice(): number {
    return this.cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );
  }

  // دالة مساعدة عشان نجيب كمية منتج معين (عشان ميكنشش كود مكرر)
  private getQuantity(productId: number): number {
    const item = this.cartItems.find((i) => i.productId === productId);
    return item ? item.quantity : 0;
  }
  clearAllItems() {
    this.cartservice.clearCart();
    this.loadCart();
  }
}
