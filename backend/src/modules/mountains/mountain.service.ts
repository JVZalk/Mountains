import { Mountain, Prisma } from '@prisma/client';
import { prisma } from '../../core/prisma/client';

export class MountainNotFoundError extends Error {
  constructor() {
    super('Mountain not found.');
  }
}

export class MountainAlreadyExistsError extends Error {
  constructor() {
    super('Mountain with this name already exists.');
  }
}

export class MountainService {
  async findAll(): Promise<Mountain[]> {
    const mountains = await prisma.mountain.findMany({
      orderBy: {
        name: 'asc',
      },
    });
    return mountains;
  }

  async findById(id: string): Promise<Mountain | null> {
    const mountain = await prisma.mountain.findUnique({
      where: { id },
    });
    return mountain;
  }

  async findByName(name: string): Promise<Mountain | null> {
    const mountain = await prisma.mountain.findUnique({
      where: { name },
    });
    return mountain;
  }

  async findByCountry(country: string): Promise<Mountain[]> {
    const mountains = await prisma.mountain.findMany({
      where: { 
        country: {
          contains: country,
          mode: 'insensitive',
        }
      },
      orderBy: {
        altitude: 'desc',
      },
    });
    return mountains;
  }

  async findByDifficulty(difficulty: string): Promise<Mountain[]> {
    const mountains = await prisma.mountain.findMany({
      where: { difficulty },
      orderBy: {
        altitude: 'desc',
      },
    });
    return mountains;
  }

  async create(data: Prisma.MountainCreateInput): Promise<Mountain> {
    const mountainWithSameName = await this.findByName(data.name);

    if (mountainWithSameName) {
      throw new MountainAlreadyExistsError();
    }

    const mountain = await prisma.mountain.create({
      data,
    });

    return mountain;
  }

  async update(id: string, data: Prisma.MountainUpdateInput): Promise<Mountain> {
    const mountain = await this.findById(id);

    if (!mountain) {
      throw new MountainNotFoundError();
    }

    const updatedMountain = await prisma.mountain.update({
      where: { id },
      data,
    });

    return updatedMountain;
  }

  async delete(id: string): Promise<void> {
    const mountain = await this.findById(id);

    if (!mountain) {
      throw new MountainNotFoundError();
    }

    await prisma.mountain.delete({
      where: { id },
    });
  }
}
