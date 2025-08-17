import { Request, Response } from 'express';
import { 
  MountainService, 
  MountainNotFoundError, 
  MountainAlreadyExistsError 
} from './mountain.service';

export class MountainController {
  async list(request: Request, response: Response): Promise<Response> {
    const mountainService = new MountainService();
    const { country, difficulty } = request.query;

    try {
      let mountains;

      if (country) {
        mountains = await mountainService.findByCountry(country as string);
      } else if (difficulty) {
        mountains = await mountainService.findByDifficulty(difficulty as string);
      } else {
        mountains = await mountainService.findAll();
      }

      return response.status(200).json(mountains);
    } catch (err) {
      console.error('Error listing mountains:', err);
      return response.status(500).json({ message: 'Internal Server Error' });
    }
  }

  async show(request: Request, response: Response): Promise<Response> {
    const { id } = request.params;
    const mountainService = new MountainService();

    try {
      const mountain = await mountainService.findById(id);

      if (!mountain) {
        return response.status(404).json({ message: 'Mountain not found' });
      }

      return response.status(200).json(mountain);
    } catch (err) {
      console.error('Error showing mountain:', err);
      return response.status(500).json({ message: 'Internal Server Error' });
    }
  }

  async create(request: Request, response: Response): Promise<Response> {
    const { name, altitude, country, state, difficulty } = request.body;
    const mountainService = new MountainService();

    try {
      const mountain = await mountainService.create({
        name,
        altitude: parseInt(altitude),
        country,
        state,
        difficulty,
      });

      return response.status(201).json(mountain);
    } catch (err) {
      if (err instanceof MountainAlreadyExistsError) {
        return response.status(409).json({ message: err.message });
      }
      console.error('Error creating mountain:', err);
      return response.status(500).json({ message: 'Internal Server Error' });
    }
  }

  async update(request: Request, response: Response): Promise<Response> {
    const { id } = request.params;
    const { name, altitude, country, state, difficulty } = request.body;
    const mountainService = new MountainService();

    try {
      const updateData: any = {};
      
      if (name) updateData.name = name;
      if (altitude) updateData.altitude = parseInt(altitude);
      if (country) updateData.country = country;
      if (state) updateData.state = state;
      if (difficulty) updateData.difficulty = difficulty;

      const mountain = await mountainService.update(id, updateData);

      return response.status(200).json(mountain);
    } catch (err) {
      if (err instanceof MountainNotFoundError) {
        return response.status(404).json({ message: err.message });
      }
      if (err instanceof MountainAlreadyExistsError) {
        return response.status(409).json({ message: err.message });
      }
      console.error('Error updating mountain:', err);
      return response.status(500).json({ message: 'Internal Server Error' });
    }
  }

  async delete(request: Request, response: Response): Promise<Response> {
    const { id } = request.params;
    const mountainService = new MountainService();

    try {
      await mountainService.delete(id);
      return response.status(204).send();
    } catch (err) {
      if (err instanceof MountainNotFoundError) {
        return response.status(404).json({ message: err.message });
      }
      console.error('Error deleting mountain:', err);
      return response.status(500).json({ message: 'Internal Server Error' });
    }
  }
}
