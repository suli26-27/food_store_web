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
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-product-component',
  styleUrl: './product-component.css',
  templateUrl: './product-component.html',
})
export class ProductComponent {
  productService = inject(ProductService)
  builder = inject(FormBuilder)
  productList = signal<any[]>([])
  isAddMode = true

  isShowModal = false
  productForm = this.builder.group({
    id: [''],
    name: [''],
    description: [''],
    price: [''],
    unit: ['']
  })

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
  startAddProduct() {
    this.isShowModal = true
  }
  closeModal() {
    this.isShowModal = false
  }
  save() {
    console.log('Mentés...')
    this.createProduct()
  }
  createProduct() {
    const newProduct = {
      name: this.productForm.value.name,
      description: this.productForm.value.description,
      price: this.productForm.value.price,
      unit: this.productForm.value.unit,
    }
    this.productService.create(newProduct).subscribe({
      next: (res) => {
        console.log(res)
        this.getProducts()
        this.closeModal()
        this.productForm.reset()
      },
      error: (err) => {
        console.error(err)
      },
    })
  }
}
