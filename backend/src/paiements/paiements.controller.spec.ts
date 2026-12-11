import { Test, TestingModule } from '@nestjs/testing';
import { PaiementsController } from './paiements.controller.js';
import { PaiementsService } from './paiements.service.js';

describe('PaiementsController', () => {
  let controller: PaiementsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PaiementsController],
      providers: [{ provide: PaiementsService, useValue: {} }],
    }).compile();

    controller = module.get<PaiementsController>(PaiementsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
