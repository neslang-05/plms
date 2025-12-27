import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BooksService {
  constructor(private prisma: PrismaService) {}

  list() {
    return this.prisma.book.findMany({ take: 50, orderBy: { createdAt: 'desc' } });
  }

  async get(id: string) {
    const book = await this.prisma.book.findUnique({ where: { id } });
    if (!book) throw new NotFoundException('Book not found');
    return book;
  }

  create(data: any) {
    return this.prisma.book.create({ data });
  }

  update(id: string, data: any) {
    return this.prisma.book.update({ where: { id }, data });
  }

  delete(id: string) {
    return this.prisma.book.delete({ where: { id } });
  }
}
