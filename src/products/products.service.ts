import { Injectable, NotFoundException } from '@nestjs/common';

export interface Product {
  id: number;
  name: string;
  price: number;
}

@Injectable()
export class ProductsService {
  private products: Product[] = [
    { id: 1, name: 'Laptop', price: 1200 },
    { id: 2, name: 'Phone', price: 800 },
  ];

  // get all product
  findAll(): Product[] {
    return this.products;
  }

  // get products by (ID)
  findOne(id: number): Product {
    const product = this.products.find((prod) => prod.id === id);
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return product;
  }

  // create new product
  create(productData: { name: string; price: number }): Product {
    const newProducts: Product = {
      id: Date.now(),
      ...productData,
    };
    this.products.push(newProducts);
    return newProducts;
  }
}
