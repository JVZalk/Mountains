import { Router } from 'express';
import { MountainController } from './mountain.controller';

const mountainsRoutes = Router();
const mountainController = new MountainController();

// Listar montanhas (com filtros opcionais por país ou dificuldade)
mountainsRoutes.get('/', mountainController.list);

// Visualizar uma montanha específica
mountainsRoutes.get('/:id', mountainController.show);

// Criar uma nova montanha
mountainsRoutes.post('/', mountainController.create);

// Atualizar uma montanha
mountainsRoutes.put('/:id', mountainController.update);

// Deletar uma montanha
mountainsRoutes.delete('/:id', mountainController.delete);

export { mountainsRoutes };
