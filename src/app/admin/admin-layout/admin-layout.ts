import { Component } from '@angular/core';
import { ProductList } from '../product-list/product-list';

@Component({
  imports: [ProductList],
  selector: 'app-admin-layout',
  styleUrl: './admin-layout.css',
  templateUrl: './admin-layout.html',
})
export class AdminLayout {}
