import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Products } from '../../models/product';
import { ProductService } from '../../services/product.service'; // <--- استدعينا الـ Service الصح
import { CartService } from '../../../cart/services/cart.service';
import { ToastService } from '../../../../../shared/toast.service';

@Component({
  selector: 'app-products-details',
  standalone: true,
  imports: [CommonModule], // <--- مهم عشان الـ *ngIf
  templateUrl: './products-details.component.html',
  styleUrl: './products-details.component.scss',
})
export class ProductsDetailsComponent implements OnInit {
  products: any = {};
  product: Products = {} as Products;
  id: number = 0;
  private readonly activatedRoute = inject(ActivatedRoute);
  // هنا التصحيح الأساسي: حقن الـ Service
  private readonly productService = inject(ProductService);
  private readonly toast = inject(ToastService);

  ngOnInit(): void {
    this.getProductIdAndData();
  }

  getProductIdAndData() {
    this.activatedRoute.paramMap.subscribe({
      next: (value) => {
        this.id = Number(value.get('id'));
        this.getproductsbyid();
      },
    });
  }

  getproductsbyid() {
    this.productService.getallproductsbyid(this.id).subscribe({
      next: (res) => {
        console.log(res);
        this.product = res;
      },
    });
  }

  // متغير بيتخزن فيه بيانات المنتج
  private readonly cartService = inject(CartService); // حقن السيرفس

  // في الدالة اللي بتجيب الداتا (next: (res) => ...)
  fetchProductData(id: number) {
    this.productService.getallproductsbyid(id).subscribe({
      next: (res) => {
        this.product = res; // خزن الداتا
        console.log(this.products);
      },
    });
  }

  // دالة زرار "أضف للكارت"
  addToMyCart() {
    console.log(this.product);

    // بنبعت الـ product اللي في الكارت للسيرفس
    this.cartService.addToCart(this.product);

    // لو حابب تشوف الداتا في الكونسول (اختياري)
    this.toast.success('Done✅');

    // نطلع رسالة النجاح مباشرة
  }
}
