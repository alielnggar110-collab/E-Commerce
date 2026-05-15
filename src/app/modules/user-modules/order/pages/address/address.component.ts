import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService, CartItem } from '../../../cart/services/cart.service'; // عدل المسار

@Component({
  selector: 'app-address',
  imports: [ReactiveFormsModule , CommonModule],
  templateUrl: './address.component.html',
  styleUrl: './address.component.scss'
})
export class AddressComponent {
checkoutForm!: FormGroup;
  cartItems: CartItem[] = [];
  totalPrice: number = 0;
  isLoading: boolean = false;

  private readonly cartService = inject(CartService);
  private readonly router = inject(Router);

  ngOnInit(): void {
    // 1. تجهيز الفورم (3 inputs)
    this.checkoutForm = new FormGroup({
      name: new FormControl('', [Validators.required]),
      address: new FormControl('', [Validators.required]),
      city: new FormControl('', [Validators.required])
    });

    // 2. جلب بيانات الكارت عشان نعرضها جنب الفورم
    this.loadCartDetails();
  }

  loadCartDetails() {
    this.cartItems = this.cartService.getCart();
    this.totalPrice = this.cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  // دالة إرسال الطلب
  placeOrder() {
    // لو الفورم فاضي أو الكارت فاضي، متابعثتش
    if (this.checkoutForm.invalid || this.cartItems.length === 0) {
      this.checkoutForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;

    // 3. تجميع الداتا (البيانات الشخصية + منتجات الكارت في أوبجكت واحد)
    const finalOrderPayload = {
      customerInfo: this.checkoutForm.value, // {name: "علي", address: "شارع 10", city: "القاهرة"}
      items: this.cartItems,                  // [{productId: 1, quantity: 2}, ...]
      totalAmount: this.totalPrice
    };

    console.log('%c الطلب النهائي اللي هيبعت للـ API:', 'color: green; font-size: 16px; font-weight: bold;');
    console.log(finalOrderPayload);

    // محاكاة الإرسال للـ API (بما إننا مش واصلين للباك إند الحقيقي)
    setTimeout(() => {
      this.isLoading = false;
      
      // هنا الـ API الحقيقي هيكون async ويعمل subscribe للـ http.post
      
      // 4. بعد النجاح: امسح الكارت وروح لصفحة النجاح أو المنتجات
      this.cartService.clearCart();
      this.router.navigate(['/products']);
      alert('Mission Done✅');
    }, 1500);
  }
}
