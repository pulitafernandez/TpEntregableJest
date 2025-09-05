import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksController } from './notebooks.controller';
import { NotebooksService } from './notebooks.service';

describe('NotebooksController', () => {
  let controller: NotebooksController;

  const mockNotebooksService = {
    findAll: jest.fn().mockResolvedValue([]), // Ajusta esto según el comportamiento esperado
    create: jest.fn().mockResolvedValue({ id: 1, name: 'Test Notebook' }), // Igual
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotebooksController],
      providers: [
        {
          provide: NotebooksService,
          useValue: mockNotebooksService,
        },
      ],
    }).compile();

    controller = module.get<NotebooksController>(NotebooksController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  // Ejemplo de prueba funcional
  it('findAll should return array of notebooks', async () => {
    const result = await controller.findAll();
    expect(result).toEqual([]);
  });
});