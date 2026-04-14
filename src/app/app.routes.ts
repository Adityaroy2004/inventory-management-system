import { Routes } from '@angular/router';
import { HomeComponent } from './component/home-component/home-component';
import { BrandsComponent } from './component/brands/brands-component/brands-component';
import { BrandForm } from './component/brands/brand-form/brand-form';
import { ProductsComponent } from './component/products/products-component';
import { ProductForm } from './component/products/product-form/product-form';
import { OrdersComponent } from './component/orders/orders-component';
import { OrderForm } from './component/orders/order-form/order-form';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent,
    },
    {
        path: 'brands',
        component: BrandsComponent,
    },
    {
        path: 'brands/add',
        component: BrandForm,
    },
    {
        path: 'brands/:id',
        component: BrandForm,
    },
    {
        path: 'products',
        component: ProductsComponent,
    },
    {
        path: 'products/add',
        component: ProductForm,
    },
    {
        path: 'products/:id',
        component: ProductForm,
    },
    {
        path: 'orders',
        component: OrdersComponent
    },
    {
        path: 'orders/add',
        component: OrderForm
    },
    {
        path: 'orders/:id',
        component: OrderForm
    }
];
