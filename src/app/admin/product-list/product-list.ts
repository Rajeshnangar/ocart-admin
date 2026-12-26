import { Component, inject } from '@angular/core';
import { ProductService } from '../services/product.service';
import { toSignal } from '@angular/core/rxjs-interop'; 
import { CurrencyPipe , DecimalPipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe, DecimalPipe],
  selector: 'app-product-list',
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})

export class ProductList {

  private productservice = inject(ProductService); 
  products = toSignal(this.productservice.getAllProducts(), { initialValue: [] }); 

}
