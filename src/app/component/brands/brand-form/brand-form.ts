import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import Brand from '../../../Interface/brand';
import { BrandService } from '../../../services/brand.service';
import { ActivatedRoute, Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-brand-form',
  imports: [MatInputModule, MatButtonModule, FormsModule, MatFormFieldModule],
  templateUrl: './brand-form.html',
  styleUrl: './brand-form.css',
})
export class BrandForm {

  name!: string;
  brandService = inject(BrandService);
  cdr = inject<any>(ChangeDetectorRef);
  router = inject(Router);
  route = inject(ActivatedRoute);
  brandId!: string;


  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.brandService.getBrand(id).subscribe((result) => {
        this.brandId = id;
        this.name = result.name;
        this.cdr.detectChanges();
      })
    }
  }

  updateBrand() {
    console.log("Brand Updated: ", this.name);
    if (!this.name) {
      alert("Brand name cannot be empty");
      return;
    }
    let brand: Brand = {
      name: this.name
    };
    this.brandService.updateBrand(this.brandId, brand).subscribe((result) => {
      alert("Brand updated successfully");
      this.router.navigateByUrl('/brands');
    })
  }

  addBrand() {
    console.log("Brand Added: ", this.name);
    if (!this.name) {
      alert("Brand name cannot be empty");
      return;
    }
    let brand: Brand = {
      name: this.name
    };
    this.brandService.addBrand(brand).subscribe((result) => {
      alert("Brand added successfully");
      this.router.navigateByUrl('/brands');
    })
  }
}
