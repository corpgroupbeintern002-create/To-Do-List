import { Test, TestingModule } from '@nestjs/testing';
import { DolistController } from './dolist.controller';

describe('DolistController', () => {
  let controller: DolistController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DolistController],
    }).compile();

    controller = module.get<DolistController>(DolistController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
