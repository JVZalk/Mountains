import { beforeEach, describe, expect, it, vi } from 'vitest';
import { MountainService, MountainAlreadyExistsError, MountainNotFoundError } from './mountain.service';
import { prisma } from '../../core/prisma/client';

// Mock the entire prisma client
vi.mock('../../core/prisma/client');

describe('Mountain Service', () => {
  let mountainService: MountainService;

  beforeEach(() => {
    mountainService = new MountainService();
    vi.clearAllMocks(); // Reset mocks before each test
  });

  it('should be able to create a new mountain', async () => {
    // Arrange: Setup the mocks
    vi.mocked(prisma.mountain.findUnique).mockResolvedValue(null);
    vi.mocked(prisma.mountain.create).mockResolvedValue({
      id: 'mountain-1',
      name: 'Monte Teste',
      altitude: 1000,
      country: 'Brasil',
      state: 'São Paulo',
      difficulty: 'Iniciante',
    });

    // Act: Call the method being tested
    const mountain = await mountainService.create({
      name: 'Monte Teste',
      altitude: 1000,
      country: 'Brasil',
      state: 'São Paulo',
      difficulty: 'Iniciante',
    });

    // Assert: Check the results
    expect(mountain).toEqual({
      id: 'mountain-1',
      name: 'Monte Teste',
      altitude: 1000,
      country: 'Brasil',
      state: 'São Paulo',
      difficulty: 'Iniciante',
    });

    expect(prisma.mountain.findUnique).toHaveBeenCalledWith({
      where: { name: 'Monte Teste' },
    });

    expect(prisma.mountain.create).toHaveBeenCalledWith({
      data: {
        name: 'Monte Teste',
        altitude: 1000,
        country: 'Brasil',
        state: 'São Paulo',
        difficulty: 'Iniciante',
      },
    });
  });

  it('should not be able to create a mountain with an existing name', async () => {
    // Arrange: Setup the mocks
    vi.mocked(prisma.mountain.findUnique).mockResolvedValue({
      id: 'mountain-1',
      name: 'Monte Teste',
      altitude: 1000,
      country: 'Brasil',
      state: 'São Paulo',
      difficulty: 'Iniciante',
    });

    // Act & Assert: The method should throw an error
    await expect(
      mountainService.create({
        name: 'Monte Teste',
        altitude: 1500,
        country: 'Brasil',
        state: 'Rio de Janeiro',
        difficulty: 'Avançada',
      })
    ).rejects.toBeInstanceOf(MountainAlreadyExistsError);

    expect(prisma.mountain.findUnique).toHaveBeenCalledWith({
      where: { name: 'Monte Teste' },
    });

    expect(prisma.mountain.create).not.toHaveBeenCalled();
  });

  it('should be able to list all mountains', async () => {
    // Arrange: Setup the mocks
    const mockMountains = [
      {
        id: 'mountain-1',
        name: 'Monte A',
        altitude: 1000,
        country: 'Brasil',
        state: 'São Paulo',
        difficulty: 'Iniciante',
      },
      {
        id: 'mountain-2',
        name: 'Monte B',
        altitude: 2000,
        country: 'Brasil',
        state: 'Minas Gerais',
        difficulty: 'Intermediária',
      },
    ];

    vi.mocked(prisma.mountain.findMany).mockResolvedValue(mockMountains);

    // Act: Call the method being tested
    const mountains = await mountainService.findAll();

    // Assert: Check the results
    expect(mountains).toEqual(mockMountains);
    expect(prisma.mountain.findMany).toHaveBeenCalledWith({
      orderBy: {
        name: 'asc',
      },
    });
  });

  it('should be able to find mountains by country', async () => {
    // Arrange: Setup the mocks
    const mockMountains = [
      {
        id: 'mountain-1',
        name: 'Monte A',
        altitude: 1000,
        country: 'Brasil',
        state: 'São Paulo',
        difficulty: 'Iniciante',
      },
    ];

    vi.mocked(prisma.mountain.findMany).mockResolvedValue(mockMountains);

    // Act: Call the method being tested
    const mountains = await mountainService.findByCountry('Brasil');

    // Assert: Check the results
    expect(mountains).toEqual(mockMountains);
    expect(prisma.mountain.findMany).toHaveBeenCalledWith({
      where: {
        country: {
          contains: 'Brasil',
          mode: 'insensitive',
        }
      },
      orderBy: {
        altitude: 'desc',
      },
    });
  });

  it('should be able to find a mountain by id', async () => {
    // Arrange: Setup the mocks
    const mockMountain = {
      id: 'mountain-1',
      name: 'Monte Teste',
      altitude: 1000,
      country: 'Brasil',
      state: 'São Paulo',
      difficulty: 'Iniciante',
    };

    vi.mocked(prisma.mountain.findUnique).mockResolvedValue(mockMountain);

    // Act: Call the method being tested
    const mountain = await mountainService.findById('mountain-1');

    // Assert: Check the results
    expect(mountain).toEqual(mockMountain);
    expect(prisma.mountain.findUnique).toHaveBeenCalledWith({
      where: { id: 'mountain-1' },
    });
  });

  it('should be able to update a mountain', async () => {
    // Arrange: Setup the mocks
    const existingMountain = {
      id: 'mountain-1',
      name: 'Monte Teste',
      altitude: 1000,
      country: 'Brasil',
      state: 'São Paulo',
      difficulty: 'Iniciante',
    };

    const updatedMountain = {
      ...existingMountain,
      altitude: 1200,
      difficulty: 'Intermediária',
    };

    vi.mocked(prisma.mountain.findUnique).mockResolvedValue(existingMountain);
    vi.mocked(prisma.mountain.update).mockResolvedValue(updatedMountain);

    // Act: Call the method being tested
    const mountain = await mountainService.update('mountain-1', {
      altitude: 1200,
      difficulty: 'Intermediária',
    });

    // Assert: Check the results
    expect(mountain).toEqual(updatedMountain);
    expect(prisma.mountain.findUnique).toHaveBeenCalledWith({
      where: { id: 'mountain-1' },
    });
    expect(prisma.mountain.update).toHaveBeenCalledWith({
      where: { id: 'mountain-1' },
      data: {
        altitude: 1200,
        difficulty: 'Intermediária',
      },
    });
  });

  it('should not be able to update a non-existing mountain', async () => {
    // Arrange: Setup the mocks
    vi.mocked(prisma.mountain.findUnique).mockResolvedValue(null);

    // Act & Assert: The method should throw an error
    await expect(
      mountainService.update('non-existing-id', {
        altitude: 1200,
      })
    ).rejects.toBeInstanceOf(MountainNotFoundError);

    expect(prisma.mountain.findUnique).toHaveBeenCalledWith({
      where: { id: 'non-existing-id' },
    });
    expect(prisma.mountain.update).not.toHaveBeenCalled();
  });

  it('should be able to delete a mountain', async () => {
    // Arrange: Setup the mocks
    const existingMountain = {
      id: 'mountain-1',
      name: 'Monte Teste',
      altitude: 1000,
      country: 'Brasil',
      state: 'São Paulo',
      difficulty: 'Iniciante',
    };

    vi.mocked(prisma.mountain.findUnique).mockResolvedValue(existingMountain);
    vi.mocked(prisma.mountain.delete).mockResolvedValue(existingMountain);

    // Act: Call the method being tested
    await mountainService.delete('mountain-1');

    // Assert: Check the results
    expect(prisma.mountain.findUnique).toHaveBeenCalledWith({
      where: { id: 'mountain-1' },
    });
    expect(prisma.mountain.delete).toHaveBeenCalledWith({
      where: { id: 'mountain-1' },
    });
  });

  it('should not be able to delete a non-existing mountain', async () => {
    // Arrange: Setup the mocks
    vi.mocked(prisma.mountain.findUnique).mockResolvedValue(null);

    // Act & Assert: The method should throw an error
    await expect(
      mountainService.delete('non-existing-id')
    ).rejects.toBeInstanceOf(MountainNotFoundError);

    expect(prisma.mountain.findUnique).toHaveBeenCalledWith({
      where: { id: 'non-existing-id' },
    });
    expect(prisma.mountain.delete).not.toHaveBeenCalled();
  });
});
