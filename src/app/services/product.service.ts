import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import Product from '../Interface/product';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  httpClient = inject(HttpClient);
  constructor() { }

  getProducts() {
    return this.httpClient.get<Product[]>(environment.apiUrl + "/products");
  }

  addProduct(product: Product) {
    return this.httpClient.post<Product>(environment.apiUrl + "/products", product);
  }

  getProduct(id: string) {
    return this.httpClient.get<Product>(environment.apiUrl + "/products/" + id);
  }

  updateProduct(id: string, product: Product) {
    return this.httpClient.put<Product>(environment.apiUrl + "/products/" + id, product);
  }
}
