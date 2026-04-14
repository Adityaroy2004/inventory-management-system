import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import Brand from '../../../Interface/brand';
import { BrandService } from '../../../services/brand.service';
import { ProductService } from '../../../services/product.service';
import Product from '../../../Interface/product';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule, MatInputModule, MatButtonModule, MatSelectModule],
  standalone: true,
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})

export class ProductForm {
  builder = inject(FormBuilder);
  productForm: FormGroup = this.builder.group({
    name: ['', [Validators.required]],
    details: [''],
    brandId: ['', [Validators.required]],
    purchasePrice: ['', [Validators.required]],
    salePrice: ['', [Validators.required]],
    availableQuantity: ['', [Validators.required]],
  });

  brandService = inject(BrandService);
  productService = inject(ProductService);
  brands: Brand[] = [];
  router = inject(Router);
  route = inject(ActivatedRoute);
  product!: string;

  ngOnInit() {
    let id = this.route.snapshot.params['id'];
    console.log(id);
    this.brandService.getBrands().subscribe((result) => (this.brands = result));
    if (id) {
      this.productService.getProduct(id).subscribe((result) => {
        this.product = result.id;
        this.productForm.patchValue(result);
      });
    }
  }

  addProduct() {
    console.log(this.productForm.value);
    if (this.productForm.invalid) {
      alert("Please fill all the required fields");
      return;
    }
    let product: Product = this.productForm.value;
    this.productService.addProduct(product).subscribe((result) => {
      alert("Product added successfully");
      this.router.navigateByUrl('/products');
    });
  }

  updateProduct() {
    if (this.productForm.invalid) {
      alert("Please fill all the required fields");
      return;
    }
    let product: Product = this.productForm.value;
    product.id = this.product;
    this.productService.updateProduct(this.product, product).subscribe((result) => {
      alert("Product updated successfully");
      this.router.navigateByUrl('/products');
    });
  }
}
