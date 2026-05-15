import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Products } from '../../products/models/product';

// لو db.json شكله: { "products": [...] }
interface DbResponse {
  products: Products[];
}

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private readonly http = inject(HttpClient);

  getProducts(): Observable<Products[]> {
    return this.http
      .get<DbResponse>('assets/db.json')
      .pipe(map((res) => res.products));
  }
}
