import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { NavbarComponent } from '../../../../../shared/components/navbar/navbar.component';
import { Products } from '../../models/product';
import { ProductCardComponent } from '../../components/product-card/product-card.component';


@Component({
  selector: 'app-products',
  imports: [NavbarComponent, RouterOutlet , CommonModule , ProductCardComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent implements OnInit {
  products: Products [] = []
  private readonly productService = inject(ProductService)

  ngOnInit ():void{
    this.getallproducts()
  }
  getallproducts(){
    this.productService.getallproducts().subscribe({
      next: (res)=>{
        this.products = res
        console.log(this.products)
      },
      error: (err) => {
        console.error('Error:', err);
      }
    })
  }

}
