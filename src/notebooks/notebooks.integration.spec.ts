import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksService } from './notebooks.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Notebook } from './entities/notebook.entity';

describe('Notebooks Integration', () => {
  let service: NotebooksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        TypeOrmModule.forRoot({
          type: 'sqlite',
          database: ':memory:',
          entities: [Notebook],
          synchronize: true,
        }),
        TypeOrmModule.forFeature([Notebook]),
      ],
      providers: [NotebooksService],
    }).compile();

    service = module.get<NotebooksService>(NotebooksService);
  });

 it('should create and retrieve notebook', async () => {
    const notebook = await service.create({ title: 'Test', content: 'Content' });
    const all = await service.findAll();
    expect(all).toHaveLength(1);
    expect(all[0].title).toBe('Test');
  });
});
