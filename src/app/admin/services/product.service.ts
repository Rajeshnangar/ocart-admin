import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../models/product';

//@Service()
@Injectable({ providedIn: 'root' })
export class ProductService {

    private http = inject(HttpClient);

    getAllProducts() {
        return this.http.get<Product[]>('product.json');
    } 
}
