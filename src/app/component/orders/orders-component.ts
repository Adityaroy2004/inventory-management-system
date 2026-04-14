import { Component, inject, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatTableDataSource, MatHeaderCellDef, MatCellDef, MatHeaderRowDef, MatRowDef, MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { OrderService } from '../../services/order.service';
import Order from '../../Interface/order';
import Product from '../../Interface/product';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ProductService } from '../../services/product.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-orders-component',
  imports: [
    RouterLink,
    MatButtonModule,
    MatInputModule,
    MatPaginatorModule,
    MatHeaderCellDef,
    MatCellDef,
    MatHeaderRowDef,
    MatRowDef,
    MatTableModule,
    MatSortModule,
    MatFormFieldModule,
  ],
  templateUrl: './orders-component.html',
  styleUrl: './orders-component.css',
})
export class OrdersComponent {
  dataSource = new MatTableDataSource<Order>([]);
  orderService = inject(OrderService);
  productService = inject(ProductService)
  products: Product[] = [];
  orders: Order[] = [];
  toaster = inject(ToastrService)

  displayedColumns: string[] = [
    "orderNo",
    "productId",
    "quantity",
    "salePrice",
    "discount",
    "totalAmount",
    'actions',
  ];
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  product: any;

  ngOnInit() {
    this.productService.getProducts().subscribe((result) => (this.products = result));
    this.orderService.getOrders().subscribe(result => {
      this.orders = result;
      this.initTable();
    })
  }

  initTable() {
    this.dataSource = new MatTableDataSource(this.orders);
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  applyFilter(event: Event) {
    this.dataSource.filter = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.paginator.firstPage();
  }

  getProductName(id: string) {
    return this.products.find(x => x.id == id)?.name;
  }

  cancelOrder(order: Order) {
    this.orderService.deleteOrder(order.id!).subscribe(() => {
      this.toaster.success("Order Cancelled");
      this.productService.getProduct(order.productId).subscribe((product) => {
        product.availableQuantity = product.availableQuantity + (+order.quantity!);
        this.productService.updateProduct(product!!.id!, product!).subscribe();
      });
      this.orders = this.orders.filter((x) => x.id != order.id)
      this.dataSource.data = this.orders;
    });
  }
}
