import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import Order from '../../../Interface/order';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ProductService } from '../../../services/product.service';
import Product from '../../../Interface/product';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../../services/order.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-order-form',
  standalone: true,
  imports: [ReactiveFormsModule, MatInputModule, MatSelectModule, MatButtonModule, CommonModule],
  templateUrl: './order-form.html',
  styleUrl: './order-form.css',
})
export class OrderForm {
  formbuilder = inject(FormBuilder);
  orderService = inject(OrderService);
  productService = inject(ProductService);
  orderForm = this.formbuilder.group<Order>({
    orderNo: '',
    productId: '',
    quantity: null,
    salePrice: null,
    discount: null,
    totalAmount: null,
  })

  products: Product[] = [];
  route = inject(ActivatedRoute);
  order!: Order;
  isEditMode = false;

  ngOnInit() {
    this.orderForm.controls.totalAmount.disable();

    let id = this.route.snapshot.params['id'];
    // Validators
    this.orderForm.controls.orderNo.addValidators(Validators.required);
    this.orderForm.controls.productId.addValidators(Validators.required);
    this.orderForm.controls.quantity.addValidators(Validators.required);

    this.productService.getProducts().subscribe((products) => {
      this.products = products;
      if (id) {
        this.isEditMode = true;
        this.orderService.getOrder(id).subscribe((result) => {
          this.order = result;
          this.orderForm.patchValue(this.order);
          this.selectedProduct = this.products.find(
            (x) => x.id == this.order.productId
          );
          this.orderForm.controls.salePrice.setValue(
            this.selectedProduct?.salePrice!
          );
          this.orderForm.controls.productId.disable();
          this.orderForm.controls.totalAmount.disable();
        });
      }
    });
    this.updateTotalAmount();
  }

  toaster = inject(ToastrService)

  router = inject(Router);
  // add order
  addOrder() {
    if (this.orderForm.invalid) {
      this.toaster.error("Please provide all details");
      return;
    }

    let formValue = this.orderForm.getRawValue() as Order;

    if (formValue.quantity! > this.selectedProduct!.availableQuantity) {
      alert('Only ' + this.selectedProduct?.availableQuantity! + ' unit is left in inventory');
      return;
    }

    this.orderService.addOrder(formValue).subscribe(() => {
      this.selectedProduct!.availableQuantity -= formValue.quantity!;

      this.productService.updateProduct(
        this.selectedProduct!.id!,
        this.selectedProduct!
      ).subscribe();

      this.toaster.success('Your order added successfully');
      this.router.navigateByUrl('/orders');
    });
  }



  //update order
  updateOrder() {
    if (this.orderForm.invalid) {
      this.toaster.error("Please provide all details");
      return;
    }

    let formValue = this.orderForm.getRawValue() as Order;

    if (formValue.quantity! > this.selectedProduct!.availableQuantity + this.order.quantity!) {
      alert('Only ' + this.selectedProduct?.availableQuantity! + ' unit is left in inventory');
      return;
    }

    this.orderService.updateOrder(this.order.id!, formValue).subscribe(() => {
      this.selectedProduct!.availableQuantity -= (formValue.quantity! - this.order.quantity!);

      this.productService.updateProduct(
        this.selectedProduct!.id!,
        this.selectedProduct!
      ).subscribe();

      this.toaster.success('Your order update successfully');
      this.router.navigateByUrl('/orders');
    });
  }



  updateTotalAmount() {
    this.orderForm.valueChanges.subscribe(() => {
      if (this.orderForm.getRawValue().productId && this.orderForm.value.quantity) {
        let total =
          this.selectedProduct?.salePrice! *
          this.orderForm.value.quantity -
          (this.orderForm.value.discount || 0);

        this.orderForm.controls.totalAmount.setValue(total, { emitEvent: false });
      }
    });
  }

  selectedProduct?: Product;
  productSelected(productId: string) {
    this.selectedProduct = this.products.find(p => p.id == productId);
    this.orderForm.controls.salePrice.enable();
    this.orderForm.controls.salePrice.setValue(this.selectedProduct?.salePrice!
    );
    this.orderForm.controls.salePrice.disable({ emitEvent: false });
  }
}
