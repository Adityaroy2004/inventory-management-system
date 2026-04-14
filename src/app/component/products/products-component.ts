import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import Product from '../../Interface/product';
import { ProductService } from '../../services/product.service';
import { MatPaginator, MatPaginatorModule } from "@angular/material/paginator";
import { MatInputModule } from '@angular/material/input';
import { MatSort, MatSortModule } from '@angular/material/sort';

@Component({
  selector: 'app-products-component',
  imports: [MatButtonModule, RouterLink, MatTableModule, MatPaginatorModule, MatInputModule, MatSortModule],
  templateUrl: './products-component.html',
  styleUrl: './products-component.css',
})
export class ProductsComponent implements OnInit {

  dataSource = new MatTableDataSource<Product>([]);
  productService = inject(ProductService);
  products: Product[] = [];
  displayedColumns = [
    'name',
    'details',
    'brandId',
    'purchasePrice',
    'salePrice',
    'availableQuantity',
    'actions'
  ];
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit() {
    this.productService.getProducts().subscribe((result) => {
      this.dataSource.data = result;
    });
  }

  initTable() {
    this.dataSource = new MatTableDataSource(this.products);
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter(event: Event) {
    this.dataSource.filter = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.paginator.firstPage();
  }
}