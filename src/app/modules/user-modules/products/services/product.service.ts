import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment.development';
import { Products } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http:HttpClient) { }
  getallproducts():Observable<any>{
    return this.http.get(environment.apiUrl + 'products')
  }
    getallproductsbyid(id: number):Observable<any>{
    return this.http.get(environment.apiUrl + 'products/' + id)
  }
  
}
