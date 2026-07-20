import { NotFoundException } from '@nestjs/common';
import { StoreService } from './store.service';

describe('StoreService - getItem', () => {
  let service: StoreService;

  beforeEach(() => {
    const mockUserItemRepo: any = {};
    const mockUserRepo: any = {};
    service = new StoreService(mockUserItemRepo, mockUserRepo);
  });

  it('should return an item by id', async () => {
    const item = await service.getItem('item_01');
    expect(item).toBeDefined();
    expect(item.id).toBe('item_01');
  });

  it('should throw NotFoundException when item id is not found', async () => {
    await expect(service.getItem('nonexistent')).rejects.toBeInstanceOf(NotFoundException);
  });
});
