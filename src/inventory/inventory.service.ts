import { Injectable } from '@nestjs/common';

@Injectable()
export class InventoryService {
  getInventoryDetails(name) {
    console.log(`Inventory details : ${name}`);
    return { message: `Inventory details for ${name} ` };
  }
}
