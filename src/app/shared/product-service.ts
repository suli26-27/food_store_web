/*
* File: product-service.ts
* Author: Erős István
* Copyright: 2026, Erős István
* Group: Szoft IIN
* Date: 2026-12-07
* Github: https://github.com/erosistvan/
* Licenc: MIT
*/

import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class ProductService {
    http = inject(HttpClient)
    url = 'http://localhost:8000/api/products'

    findAll() {
        return this.http.get(this.url)
    }
    create(product: any) {
        return this.http.post(this.url, product)
    }
}
