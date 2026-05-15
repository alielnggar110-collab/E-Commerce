import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { Observable, map } from 'rxjs';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private http: HttpClient) {}
  register(data: any): Observable<any> {
    return this.http.post(environment.apiUrl + 'users', data);
  }
     login(data: any): Observable<any> {
    return this.http.get<any[]>(environment.apiUrl + 'users').pipe(
      map((users) => {
        const foundUser = users.find(
          (user) => user.email === data.email && user.password === data.password
        );

        if (foundUser) {
          const realUserData = {
            id: foundUser.id,
            email: foundUser.email,
          };

          const encodedData = btoa(JSON.stringify(realUserData));
          const dynamicToken = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${encodedData}.fake-signature-for-now`;

          return {
            message: 'success',
            token: dynamicToken
          };
        } else {
          throw new Error('الإيميل أو كلمة المرور غير صحيحة');
        }
      })
    );
  }

    gettoken(): string | null {
    if (typeof window != 'undefined') {
      return localStorage.getItem('token');
    } else {
      return null;
    }
  }

  saveToken(token: string) {
      localStorage.setItem('token', token);
  }
  islogin(): boolean {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      return token !== null;
    } else return false;
  }

  isloogedin(): boolean {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          // فك التوكين، لو نجح يبقى توكن حقيقي
          jwtDecode(token);
          return true; 
        } catch (error) {
          // لو وقع في Error يبقى كلام فاضى، امسحه وارفضه
          localStorage.removeItem('token');
          return false;
        }
      }
    }
    return false;
  }

  decodetoken(): any {
    try {
      const decoded = jwtDecode(localStorage.getItem('token')!);
      return decoded;
    } catch {
      this.logout();
    }
  }

  logout() {
    localStorage.removeItem('token'); // بنمسح التوكن فقط
  }
}
