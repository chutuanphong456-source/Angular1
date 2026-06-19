import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService, Product as ProductType } from '../../services/product';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class ProductComponent implements OnInit {
  products: ProductType[] = [];
  newProduct: ProductType = { name: '', price: 0, description: ''};
  isEditing: boolean = false;
  editingProductId?: number;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getAllProducts().subscribe({
      next: (data) => this.products = data,
      error: (err) => console.error('Lỗi lấy danh sách:', err)
    });
  }

  saveProduct(): void {
    if (!this.newProduct.name || this.newProduct.price <= 0) return;

    if (this.isEditing && this.editingProductId) {
      this.productService.updateProduct(this.editingProductId, this.newProduct).subscribe({
        next: () => { this.loadProducts(); this.resetForm(); },
        error: (err) => console.error('Lỗi cập nhật:', err)
      });
    } else {
      this.productService.createProduct(this.newProduct).subscribe({
        next: () => { this.loadProducts(); this.resetForm(); },
        error: (err) => console.error('Lỗi thêm mới:', err)
      });
    }
  }

  editProduct(product: ProductType): void {
    this.isEditing = true;
    this.editingProductId = product.id;
    this.newProduct = { ...product };
  }

  deleteProduct(id?: number): void {
    if (!id || !confirm('Bạn có chắc muốn xóa không?')) return;
    this.productService.deleteProduct(id).subscribe({
      next: () => this.loadProducts(),
      error: (err) => console.error('Lỗi xóa:', err)
    });
  }

  resetForm(): void {
    this.isEditing = false;
    this.editingProductId = undefined;
    this.newProduct = { name: '', price: 0, description: ''};
  }
}
