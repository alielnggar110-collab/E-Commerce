import { Component, inject } from '@angular/core';
import { NavbarComponent } from '../../../../shared/components/navbar/navbar.component';
import { RouterOutlet } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  FormGroup,
  FormControl,
  FormBuilder,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [NavbarComponent, RouterOutlet, ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  errorMsg: string = '';
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  isLoading: boolean = false;

  authForm = new FormGroup({
    // 1. الإيميل لازم يكون gmail.com بالظبط
    email: new FormControl('', [
      Validators.required,
      Validators.pattern('^[a-zA-Z0-9._%+-]+@gmail\\.com$'),
    ]),

    // 2. الباسورد: حد أقصى 8 حروف، حد أقصى 5 أرقام، وفيه علامة
    password: new FormControl('', [
      Validators.required,
      // {1,8} معناها من 1 لحد 8 حروف بس
      // (?!(.*\\d){6}) معناها مفيش 6 أرقام (يعني أقصى حاجة 5)
      // (?=.*[@#%&*$]) معناها لازم فيه علامة من دول
      Validators.pattern('^(?!(.*\\d){6})(?=.*[@#%&*$]).{1,8}$'),
    ]),
  });

  getValues() {
    if (this.authForm.valid) {
      this.isLoading = true;
      this.authService.login(this.authForm.value).subscribe({
        next: (res) => {
          console.log(res);
          if (res.message == 'success') {
            this.authService.saveToken(res.token);
            this.router.navigate(['/home']);
            this.isLoading = false;
          }
        },

        error: (error) => {
          console.log(error);
          this.errorMsg = error.error.message;
          this.isLoading = false;
        },
      });
    } else {
      this.authForm.markAllAsTouched();
    }
  }
}
