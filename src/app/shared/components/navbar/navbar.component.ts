import { Component, inject, Input, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../modules/auth-modules/services/auth.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../../modules/user-modules/cart/services/cart.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  authService = inject(AuthService);
  private readonly router = inject(Router);
  public readonly cartService = inject(CartService);

  @Input() authType: string = '';
  mobileopen: boolean = false;
  tooglemobile() {
    this.mobileopen = !this.mobileopen;
  }
  onLogout() {
    this.authService.logout(); // امسح التوكن
    this.router.navigate(['/login']); // روح على صفحة اللوجين
  }
  ngOnInit(): void {
    console.log(this.authService.decodetoken());
    this.cartService.refreshCart();
  }
}
