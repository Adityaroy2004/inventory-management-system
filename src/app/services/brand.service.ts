import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import Brand from '../Interface/brand';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class BrandService {
  httpClient = inject(HttpClient);
  constructor() { }

  // API calls for brands
  getBrands() {
    return this.httpClient.get<Brand[]>(environment.apiUrl + "/brands");
  }

  addBrand(brand: Brand) {
    return this.httpClient.post<Brand>(environment.apiUrl + "/brands", brand);
  }

  getBrand(brandId: string) {
    return this.httpClient.get<Brand>(environment.apiUrl + "/brands/" + brandId);
  }

  updateBrand(id: string, brand: Brand) {
    return this.httpClient.put<Brand>(environment.apiUrl + "/brands/" + id, brand);
  }

}
