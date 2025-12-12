import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';


@Injectable()
export class ProductsService {
  
  // ใช้ constant ตาม naming conventions
  private readonly BLACK_FRIDAY_DISCOUNT_RATE = 0.30;

  // Mock data "Camping Products" — 10 items
  private products: Product[] = [
    { id: 1, name: 'Tent', price: 99.99, description: 'A waterproof camping tent' },
    { id: 2, name: 'Sleeping Bag', price: 49.99, description: 'A warm sleeping bag for cold nights' },
    { id: 3, name: 'Camping Stove', price: 29.99, description: 'A portable stove for cooking' },
    { id: 4, name: 'Backpack', price: 79.99, description: 'A durable backpack for hiking' },
    { id: 5, name: 'Lantern', price: 19.99, description: 'A battery-powered lantern' },
    { id: 6, name: 'Camping Chair', price: 39.99, description: 'A foldable camping chair' },
    { id: 7, name: 'Water Bottle', price: 14.99, description: 'A reusable water bottle' },
    { id: 8, name: 'First Aid Kit', price: 24.99, description: 'A compact first aid kit' },
    { id: 9, name: 'Hiking Boots', price: 89.99, description: 'Waterproof hiking boots' },
    { id: 10, name: 'Map and Compass', price: 9.99, description: 'Essential navigation tools' },
  ];
  create(createProductDto: CreateProductDto) {
    const newId = this.products.length > 0 ? Math.max(...this.products.map(p => p.id)) + 1 : 1; 
    
    const newProduct: Product = { id: newId, ...createProductDto };
    this.products.push(newProduct);
    return newProduct;
  }

  findAll() {
    return this.products;
  }

  findOne(id: number) { 
    return this.products.find(product => product.id === id); 
  } 

  getBlackFridayProducts() {
    return this.products.map(product => ({
      ...product,
      blackFridayPrice: product.price * 0.7
    }));
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    return `This action updates a #${id} product`;
  }

  remove(id: number) {
    return `This action removes a #${id} product`;
  }
}