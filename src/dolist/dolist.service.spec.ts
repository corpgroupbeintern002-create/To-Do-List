import { Test, TestingModule } from '@nestjs/testing';
import { DolistService } from './dolist.service';

describe('DolistService', () => {
  let service: DolistService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DolistService],
    }).compile();

    service = module.get<DolistService>(DolistService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
