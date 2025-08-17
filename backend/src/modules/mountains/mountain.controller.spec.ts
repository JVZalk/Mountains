import { describe, it, expect, beforeEach, vi } from 'vitest';
import { Request, Response } from 'express';
import { MountainController } from './mountain.controller';
import { MountainService, MountainNotFoundError, MountainAlreadyExistsError } from './mountain.service';

// Mock the MountainService
vi.mock('./mountain.service');

describe('Mountain Controller', () => {
  let mountainController: MountainController;
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let mockMountainService: any;

  beforeEach(() => {
    mountainController = new MountainController();
    
    // Create mock response with chaining methods
    mockResponse = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn().mockReturnThis(),
      send: vi.fn().mockReturnThis(),
    };

    // Mock MountainService
    mockMountainService = {
      findAll: vi.fn(),
      findByCountry: vi.fn(),
      findByDifficulty: vi.fn(),
      findById: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    };

    // Replace the constructor to return our mock
    vi.mocked(MountainService).mockImplementation(() => mockMountainService);
  });

  describe('list', () => {
    it('should return all mountains when no filters are provided', async () => {
      // Arrange
      const mockMountains = [
        { id: '1', name: 'Monte A', altitude: 1000, country: 'Brasil', state: 'SP', difficulty: 'Iniciante' },
        { id: '2', name: 'Monte B', altitude: 2000, country: 'Brasil', state: 'MG', difficulty: 'Intermediária' },
      ];

      mockRequest = {
        query: {},
      };

      mockMountainService.findAll.mockResolvedValue(mockMountains);

      // Act
      await mountainController.list(mockRequest as Request, mockResponse as Response);

      // Assert
      expect(mockMountainService.findAll).toHaveBeenCalled();
      expect(mockResponse.status).toHaveBeenCalledWith(200);
      expect(mockResponse.json).toHaveBeenCalledWith(mockMountains);
    });

    it('should filter mountains by country when country query is provided', async () => {
      // Arrange
      const mockMountains = [
        { id: '1', name: 'Monte A', altitude: 1000, country: 'Brasil', state: 'SP', difficulty: 'Iniciante' },
      ];

      mockRequest = {
        query: { country: 'Brasil' },
      };

      mockMountainService.findByCountry.mockResolvedValue(mockMountains);

      // Act
      await mountainController.list(mockRequest as Request, mockResponse as Response);

      // Assert
      expect(mockMountainService.findByCountry).toHaveBeenCalledWith('Brasil');
      expect(mockResponse.status).toHaveBeenCalledWith(200);
      expect(mockResponse.json).toHaveBeenCalledWith(mockMountains);
    });

    it('should filter mountains by difficulty when difficulty query is provided', async () => {
      // Arrange
      const mockMountains = [
        { id: '1', name: 'Monte A', altitude: 1000, country: 'Brasil', state: 'SP', difficulty: 'Iniciante' },
      ];

      mockRequest = {
        query: { difficulty: 'Iniciante' },
      };

      mockMountainService.findByDifficulty.mockResolvedValue(mockMountains);

      // Act
      await mountainController.list(mockRequest as Request, mockResponse as Response);

      // Assert
      expect(mockMountainService.findByDifficulty).toHaveBeenCalledWith('Iniciante');
      expect(mockResponse.status).toHaveBeenCalledWith(200);
      expect(mockResponse.json).toHaveBeenCalledWith(mockMountains);
    });
  });

  describe('show', () => {
    it('should return a mountain when it exists', async () => {
      // Arrange
      const mockMountain = {
        id: '1',
        name: 'Monte Teste',
        altitude: 1000,
        country: 'Brasil',
        state: 'SP',
        difficulty: 'Iniciante'
      };

      mockRequest = {
        params: { id: '1' },
      };

      mockMountainService.findById.mockResolvedValue(mockMountain);

      // Act
      await mountainController.show(mockRequest as Request, mockResponse as Response);

      // Assert
      expect(mockMountainService.findById).toHaveBeenCalledWith('1');
      expect(mockResponse.status).toHaveBeenCalledWith(200);
      expect(mockResponse.json).toHaveBeenCalledWith(mockMountain);
    });

    it('should return 404 when mountain does not exist', async () => {
      // Arrange
      mockRequest = {
        params: { id: 'non-existing-id' },
      };

      mockMountainService.findById.mockResolvedValue(null);

      // Act
      await mountainController.show(mockRequest as Request, mockResponse as Response);

      // Assert
      expect(mockMountainService.findById).toHaveBeenCalledWith('non-existing-id');
      expect(mockResponse.status).toHaveBeenCalledWith(404);
      expect(mockResponse.json).toHaveBeenCalledWith({ message: 'Mountain not found' });
    });
  });

  describe('create', () => {
    it('should create a new mountain successfully', async () => {
      // Arrange
      const mockMountain = {
        id: '1',
        name: 'Monte Teste',
        altitude: 1000,
        country: 'Brasil',
        state: 'SP',
        difficulty: 'Iniciante'
      };

      mockRequest = {
        body: {
          name: 'Monte Teste',
          altitude: '1000',
          country: 'Brasil',
          state: 'SP',
          difficulty: 'Iniciante'
        },
      };

      mockMountainService.create.mockResolvedValue(mockMountain);

      // Act
      await mountainController.create(mockRequest as Request, mockResponse as Response);

      // Assert
      expect(mockMountainService.create).toHaveBeenCalledWith({
        name: 'Monte Teste',
        altitude: 1000,
        country: 'Brasil',
        state: 'SP',
        difficulty: 'Iniciante'
      });
      expect(mockResponse.status).toHaveBeenCalledWith(201);
      expect(mockResponse.json).toHaveBeenCalledWith(mockMountain);
    });

    it('should return 409 when mountain already exists', async () => {
      // Arrange
      mockRequest = {
        body: {
          name: 'Monte Existente',
          altitude: '1000',
          country: 'Brasil',
          state: 'SP',
          difficulty: 'Iniciante'
        },
      };

      mockMountainService.create.mockRejectedValue(new MountainAlreadyExistsError());

      // Act
      await mountainController.create(mockRequest as Request, mockResponse as Response);

      // Assert
      expect(mockResponse.status).toHaveBeenCalledWith(409);
      expect(mockResponse.json).toHaveBeenCalledWith({ 
        message: 'Mountain with this name already exists.' 
      });
    });
  });

  describe('update', () => {
    it('should update a mountain successfully', async () => {
      // Arrange
      const mockMountain = {
        id: '1',
        name: 'Monte Teste Atualizado',
        altitude: 1200,
        country: 'Brasil',
        state: 'SP',
        difficulty: 'Intermediária'
      };

      mockRequest = {
        params: { id: '1' },
        body: {
          name: 'Monte Teste Atualizado',
          altitude: '1200',
          difficulty: 'Intermediária'
        },
      };

      mockMountainService.update.mockResolvedValue(mockMountain);

      // Act
      await mountainController.update(mockRequest as Request, mockResponse as Response);

      // Assert
      expect(mockMountainService.update).toHaveBeenCalledWith('1', {
        name: 'Monte Teste Atualizado',
        altitude: 1200,
        difficulty: 'Intermediária'
      });
      expect(mockResponse.status).toHaveBeenCalledWith(200);
      expect(mockResponse.json).toHaveBeenCalledWith(mockMountain);
    });

    it('should return 404 when trying to update non-existing mountain', async () => {
      // Arrange
      mockRequest = {
        params: { id: 'non-existing-id' },
        body: { name: 'Novo Nome' },
      };

      mockMountainService.update.mockRejectedValue(new MountainNotFoundError());

      // Act
      await mountainController.update(mockRequest as Request, mockResponse as Response);

      // Assert
      expect(mockResponse.status).toHaveBeenCalledWith(404);
      expect(mockResponse.json).toHaveBeenCalledWith({ 
        message: 'Mountain not found.' 
      });
    });
  });

  describe('delete', () => {
    it('should delete a mountain successfully', async () => {
      // Arrange
      mockRequest = {
        params: { id: '1' },
      };

      mockMountainService.delete.mockResolvedValue(undefined);

      // Act
      await mountainController.delete(mockRequest as Request, mockResponse as Response);

      // Assert
      expect(mockMountainService.delete).toHaveBeenCalledWith('1');
      expect(mockResponse.status).toHaveBeenCalledWith(204);
      expect(mockResponse.send).toHaveBeenCalled();
    });

    it('should return 404 when trying to delete non-existing mountain', async () => {
      // Arrange
      mockRequest = {
        params: { id: 'non-existing-id' },
      };

      mockMountainService.delete.mockRejectedValue(new MountainNotFoundError());

      // Act
      await mountainController.delete(mockRequest as Request, mockResponse as Response);

      // Assert
      expect(mockResponse.status).toHaveBeenCalledWith(404);
      expect(mockResponse.json).toHaveBeenCalledWith({ 
        message: 'Mountain not found.' 
      });
    });
  });
});
