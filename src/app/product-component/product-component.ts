/*
* File: product-component.ts
* Author: Erős István
* Copyright: 2026, Erős István
* Group: Szoft IIN
* Date: 2026-12-07
* Github: https://github.com/erosistvan/
* Licenc: MIT
*/

import { Component, inject, signal } from '@angular/core';
import { ProductService } from '../shared/product-service';

@Component({
  imports: [],
  selector: 'app-product-component',
  styleUrl: './product-component.css',
  templateUrl: './product-component.html',
})
export class ProductComponent {
  productService = inject(ProductService)
  productList = signal<any[]>([])

  ngOnInit() {
    this.getProducts()
  }
  getProducts() { 
    this.productService.findAll().subscribe({
      next: (res: any) => {
        console.log(res)
        this.productList.set(res.data)
      },
      error: (err) => {
        console.error(err)
      },
    })
  }
  createProduct() {}
}
