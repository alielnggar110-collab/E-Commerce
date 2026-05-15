import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';
import { AuthService } from '../../../auth-modules/services/auth.service'; // <-- 1. استدعينا AuthService
import { jwtDecode } from 'jwt-decode'; // <-- 2. استدعينا jwtDecode

export interface CartItem {
  productId: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  // حققنا الـ AuthService عشان نجيب ID اليوسر
  private readonly authService = inject(AuthService);

  // شلنا المتغير الثابت ده
  // private CART_KEY = 'my_cart'; 

  // 3. عملنا دالة تقرأ الـ ID من التوكن وتعمل مفتاح ديناميكي
  getCartKey(): string {
    const decoded = this.authService.decodetoken();
    if (decoded) {
      // التوكن بتاعك فيه حقل id، لو لقيه، خلي مفتاح الكارت هو (my_cart_5) مثلاً
      return `my_cart_${decoded.id || decoded.sub }`; 
    }
    return 'my_cart_guest'; // لو مش مسجل دخول، خليه كارت ضيف
  }

  private cartItemsSubject = new BehaviorSubject<CartItem[]>(this.getCart());
  cartItems$ = this.cartItemsSubject.asObservable();
  cartCount$ = this.cartItems$.pipe(
    map(items => items.reduce((total, item) => total + item.quantity, 0))
  );

  constructor() {}

  // 4. غيرنا كل مكان كنا بنكتب فيه this.CART_KEY لينادي الدالة الجديدة
  getCart(): CartItem[] {
    if (typeof window !== 'undefined') {
      const data = localStorage.getItem(this.getCartKey()); // استخدمنا الدالة
      return data ? JSON.parse(data) : [];
    }
    return [];
  }

  private saveCart(items: CartItem[]) {
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.getCartKey(), JSON.stringify(items)); // استخدمنا الدالة
    }
  }

  addToCart(product: any) {
    let cart = this.getCart();
    let existingItem = cart.find(item => item.productId === product.id);
    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({
        productId: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity: 1
      });
    }
    this.saveCart(cart);
    this.cartItemsSubject.next(cart);
  }

  updateQuantity(productId: number, newQuantity: number) {
    let cart = this.getCart();
    if (newQuantity <= 0) {
      cart = cart.filter(item => item.productId !== productId);
    } else {
      let item = cart.find(item => item.productId === productId);
      if (item) item.quantity = newQuantity;
    }
    this.saveCart(cart);
    this.cartItemsSubject.next(cart);
  }

  removeFromCart(productId: number) {
    let cart = this.getCart();
    cart = cart.filter(item => item.productId !== productId);
    this.saveCart(cart);
    this.cartItemsSubject.next(cart);
  }

  clearCart() {
    const emptyCart: CartItem[] = [];
    this.saveCart(emptyCart);
    this.cartItemsSubject.next(emptyCart);
  }

   refreshCart() {
    this.cartItemsSubject.next(this.getCart());
  }
}