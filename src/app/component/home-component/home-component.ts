import { Component, inject, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { BrandService } from '../../services/brand.service';
import { OrderService } from '../../services/order.service';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-home-component',
  standalone: true,
  imports: [MatCardModule],
  templateUrl: './home-component.html',
  styleUrls: ['./home-component.css'],
})
export class HomeComponent implements OnInit {

  totalBrands = 0;
  totalProducts = 0;
  totalOrders = 0;

  brands: any[] = [];
  products: any[] = [];
  orders: any[] = [];

  brandService = inject(BrandService);
  productService = inject(ProductService);
  orderService = inject(OrderService);

  ngOnInit(): void {

    //  localStorage se data
    const savedBrands = localStorage.getItem('brands');
    const savedProducts = localStorage.getItem('products');
    const savedOrders = localStorage.getItem('orders');

    if (savedBrands) {
      this.brands = JSON.parse(savedBrands);
      this.totalBrands = this.brands.length;
    }

    if (savedProducts) {
      this.products = JSON.parse(savedProducts);
      this.totalProducts = this.products.length;
    }

    if (savedOrders) {
      this.orders = JSON.parse(savedOrders);
      this.totalOrders = this.orders.length;
    }

    //   API call & localStorage update
    this.brandService.getBrands().subscribe(res => {
      this.brands = res;
      this.totalBrands = res.length;
      localStorage.setItem('brands', JSON.stringify(res));
    });

    this.productService.getProducts().subscribe(res => {
      this.products = res;
      this.totalProducts = res.length;
      localStorage.setItem('products', JSON.stringify(res));
    });

    this.orderService.getOrders().subscribe(res => {
      this.orders = res;
      this.totalOrders = res.length;
      localStorage.setItem('orders', JSON.stringify(res));
    });
  }
}
