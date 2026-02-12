import { Router } from 'express';
import categoriaController from '../controllers/categoria.controller.js';

const routes = Router();

routes.post('/categorias', categoriaController.criar);
routes.get('/categorias', categoriaController.listarTodos);
routes.get('/categorias/:id', categoriaController.selecionarPorId);
routes.patch('/categorias/editar/:id', categoriaController.editar);
routes.delete('/categorias/excluir/:id', categoriaController.excluir);

export default routes;
